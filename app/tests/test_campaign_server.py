import json
import re
import shutil
from contextlib import closing
from html.parser import HTMLParser
from http.client import HTTPConnection
from http.cookies import SimpleCookie
from pathlib import Path
from threading import Thread
from urllib.parse import urljoin, urlsplit

import pytest

from tools import campaign_server as campaign


@pytest.fixture
def local_server(tmp_path):
    with campaign.CampaignServer(tmp_path, 0) as server:
        thread = Thread(target=server.serve_forever, kwargs={"poll_interval": 0.02})
        thread.start()
        try:
            yield server
        finally:
            server.shutdown()
            thread.join()


def request(server, path, *, headers=None, method="GET"):
    with closing(HTTPConnection("127.0.0.1", server.server_port, timeout=5)) as client:
        client.request(method, path, headers=headers or {})
        response = client.getresponse()
        return response.status, response.headers, response.read()


def session_cookie(server):
    path = urlsplit(server.session_url).path
    status, headers, body = request(server, path)
    assert status == 303 and headers["Location"] == "/" and body == b""
    assert headers["Cache-Control"] == "no-store"
    assert headers["Referrer-Policy"] == "no-referrer"
    cookies = SimpleCookie(headers["Set-Cookie"])
    cookie = cookies[campaign.SESSION_COOKIE]
    assert (
        cookie["httponly"] and cookie["samesite"] == "Strict" and cookie["path"] == "/"
    )
    return {"Cookie": f"{cookie.key}={cookie.value}"}


def test_only_personal_link_opens_campaign(local_server, capsys):
    server = local_server
    assert server.server_address[0] == "127.0.0.1"
    for path in ("/", "/api/campagne", "/ateliers/moteur.js", "/session/inconnu"):
        assert request(server, path)[0] == 403
    assert request(server, server.login_path, headers={"Host": "autre.test"})[0] == 403
    home = server.root / "site/campagne/index.html"
    home.parent.mkdir(parents=True)
    home.write_text("Campagne privée", encoding="utf-8")
    headers = session_cookie(server)
    assert request(server, "/", headers=headers)[2].decode() == "Campagne privée"
    assert request(server, "/", headers={**headers, "Host": "autre.test"})[0] == 403
    assert capsys.readouterr().err == ""


def test_serves_only_listed_files_with_expected_types(local_server):
    server = local_server
    site = server.root / "site/campagne"
    workshop = server.root / "curriculum/v3.0.0/ateliers"
    site.mkdir(parents=True)
    workshop.mkdir(parents=True)
    headers = session_cookie(server)
    for endpoint, file, mime in (
        ("/campus.webp", site / "campus.webp", "image/webp"),
        ("/chapitres.webp", site / "chapitres.webp", "image/webp"),
        ("/favicon.svg", site / "favicon.svg", "image/svg+xml"),
        ("/mission.css", site / "mission.css", "text/css"),
        ("/ateliers/moteur.js", workshop / "moteur.js", "text/javascript"),
    ):
        file.write_bytes(b"fixture")
        status, response_headers, data = request(server, endpoint, headers=headers)
        assert status == 200 and data == b"fixture"
        assert response_headers.get_content_type() == mime
        assert response_headers["X-Content-Type-Options"] == "nosniff"
        assert request(server, endpoint, headers=headers, method="HEAD")[2] == b""
    private = site / "notes.md"
    private.write_bytes(b"notes")
    (site / "app.js").symlink_to(private)
    for path in ("/notes.md", "/app.js", "/.learning/state.json", "/ateliers/"):
        assert request(server, path, headers=headers)[0] == 404


def test_api_reads_current_catalog_and_refuses_writes(local_server, monkeypatch):
    server = local_server
    headers = session_cookie(server)
    calls = []

    def catalog(root):
        calls.append(root)
        return {"official": {"completed": len(calls)}}

    monkeypatch.setattr(campaign, "build_catalog", catalog)
    for count in (1, 2):
        status, response_headers, data = request(
            server, "/api/campagne", headers=headers
        )
        assert (
            status == 200 and response_headers.get_content_type() == "application/json"
        )
        assert response_headers["Cache-Control"] == "no-store"
        assert json.loads(data)["official"]["completed"] == count
    for method in ("POST", "PUT", "DELETE"):
        status, response_headers, _ = request(
            server, "/api/campagne", headers=headers, method=method
        )
        assert status == 405 and response_headers["Allow"] == "GET, HEAD"
    assert calls == [server.root, server.root]


def test_catalog_failure_does_not_disclose_a_local_path(local_server, monkeypatch):
    def unavailable(root):
        raise OSError(f"{root}/.learning")

    monkeypatch.setattr(campaign, "build_catalog", unavailable)
    status, headers, body = request(
        local_server, "/api/campagne", headers=session_cookie(local_server)
    )
    assert status == 500 and headers.get_content_type() == "application/json"
    assert json.loads(body)["error"]
    assert str(local_server.root).encode() not in body


class PageAssets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in {"img", "script"} and "src" in attrs:
            self.urls.append(attrs["src"])
        if tag == "link" and attrs.get("rel") in {"stylesheet", "icon"}:
            self.urls.append(attrs["href"])


def test_real_page_loads_its_assets_and_all_catalog_scenarios(local_server):
    """Follow the local links exactly as served, including module and CSS imports."""
    project = Path(__file__).resolve().parents[2]
    root = local_server.root
    for folder in ("site/campagne", "curriculum"):
        shutil.copytree(project / folder, root / folder)
    auth = session_cookie(local_server)
    status, _, page = request(local_server, "/", headers=auth)
    assert status == 200
    parser = PageAssets()
    parser.feed(page.decode())
    queued = list(parser.urls)
    visited = set()
    scenario_ids = set()
    while queued:
        path = queued.pop()
        if path in visited:
            continue
        visited.add(path)
        status, headers, body = request(local_server, path, headers=auth)
        assert status == 200 and body, path
        mime = headers.get_content_type()
        children = []
        if mime == "text/javascript":
            script = body.decode()
            children = re.findall(
                r"""^\s*import\s+[^;]*?["']([^"']+)["']""", script, re.MULTILINE
            )
            scenario_ids.update(re.findall(r'^\s*"(J\d{3})"\s*:\s*\{', script, re.M))
        elif mime == "text/css":
            children = re.findall(r"""url\(\s*["']?([^'" )]+)""", body.decode())
        queued.extend(
            urljoin(path, child) for child in children if not child.startswith("data:")
        )
    assert {
        "/app.js", "/carnet.js", "/mission.js", "/carte.js", "/ateliers/moteur.js"
    } <= visited
    status, _, catalog = request(local_server, "/api/campagne", headers=auth)
    assert status == 200
    missions = json.loads(catalog)["missions"]
    assert {row["scenario"] for row in missions} == scenario_ids
    assert len(scenario_ids) == 390
