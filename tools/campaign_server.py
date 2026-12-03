"""Serveur local de la campagne, accessible via le lien de session du terminal."""

from __future__ import annotations

import argparse
import json
import secrets
from http import HTTPStatus
from http.cookies import CookieError, SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from tools.campaign_catalog import build_catalog

LOOPBACK = "127.0.0.1"
DEFAULT_PORT = 8766
SESSION_COOKIE = "aegis_campaign"
SITE_FILES = (
    "index.html",
    "data-init.js",
    "app.js",
    "styles.css",
    "carte.js",
    "carte.css",
    "carnet.js",
    "mission.js",
    "mission.css",
    "campus.webp",
    "lieux.webp",
    "chapitres.webp",
    "favicon.svg",
)
WORKSHOP_FILES = ("debut.js", "milieu.js", "fin.js", "moteur.js")
ASSETS = {f"/{name}": Path("site/campagne") / name for name in SITE_FILES}
ASSETS["/"] = ASSETS["/index.html"]
ASSETS.update(
    {
        f"/ateliers/{name}": Path("curriculum/v3.0.0/ateliers") / name
        for name in WORKSHOP_FILES
    }
)
CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
}


class CampaignServer(ThreadingHTTPServer):
    def __init__(self, root: Path, port: int = DEFAULT_PORT):
        self.root = root.resolve()
        self.login_path = f"/session/{secrets.token_urlsafe(32)}"
        self.cookie_token = secrets.token_urlsafe(32)
        super().__init__((LOOPBACK, port), CampaignHandler)

    @property
    def session_url(self) -> str:
        return f"http://{LOOPBACK}:{self.server_port}{self.login_path}"


class CampaignHandler(BaseHTTPRequestHandler):
    server: CampaignServer

    def log_message(self, format: str, *args: object) -> None:
        # L’URL d’entrée contient le secret de session.
        pass

    def _reply(
        self,
        status: HTTPStatus,
        body: bytes = b"",
        content_type: str = "text/plain; charset=utf-8",
        *,
        headers: dict[str, str] | None = None,
    ) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self'; connect-src 'self'; object-src 'none'; "
            "frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
        )
        for name, value in (headers or {}).items():
            self.send_header(name, value)
        self.end_headers()
        if self.command != "HEAD" and body:
            self.wfile.write(body)

    def _authenticated(self) -> bool:
        cookies = SimpleCookie()
        try:
            cookies.load(self.headers.get("Cookie", ""))
        except CookieError:
            return False
        cookie = cookies.get(SESSION_COOKIE)
        return bool(
            cookie
            and cookie.value.isascii()
            and secrets.compare_digest(cookie.value, self.server.cookie_token)
        )

    def do_GET(self) -> None:
        hosts = self.headers.get_all("Host", [])
        port = self.server.server_port
        if len(hosts) != 1 or hosts[0] not in {
            f"{LOOPBACK}:{port}",
            f"localhost:{port}",
        }:
            self._reply(HTTPStatus.FORBIDDEN, "Hôte refusé.".encode())
            return
        if self.path.isascii() and secrets.compare_digest(
            self.path, self.server.login_path
        ):
            token = self.server.cookie_token
            self._reply(
                HTTPStatus.SEE_OTHER,
                headers={
                    "Location": "/",
                    "Set-Cookie": (
                        f"{SESSION_COOKIE}={token}; Path=/; HttpOnly; SameSite=Strict"
                    ),
                },
            )
            return
        if not self._authenticated():
            self._reply(
                HTTPStatus.FORBIDDEN,
                "Ouvre le lien de session affiché par make campagne.".encode(),
            )
            return

        route = self.path.partition("?")[0]
        if route == "/api/campagne":
            try:
                catalog = build_catalog(self.server.root)
                data = json.dumps(catalog, ensure_ascii=False, allow_nan=False).encode()
            except (OSError, ValueError, RuntimeError):
                self._reply(
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                    b'{"error":"Impossible de lire la campagne."}',
                    "application/json; charset=utf-8",
                )
                return
            self._reply(HTTPStatus.OK, data, "application/json; charset=utf-8")
            return

        relative = ASSETS.get(route)
        if relative is None:
            self._reply(HTTPStatus.NOT_FOUND)
            return
        path = self.server.root / relative
        try:
            if path.resolve() != path or not path.is_file():
                self._reply(HTTPStatus.NOT_FOUND)
                return
            data = path.read_bytes()
        except (OSError, RuntimeError):
            self._reply(HTTPStatus.NOT_FOUND)
            return
        self._reply(HTTPStatus.OK, data, CONTENT_TYPES[path.suffix])

    do_HEAD = do_GET

    def do_POST(self) -> None:
        self._reply(HTTPStatus.METHOD_NOT_ALLOWED, headers={"Allow": "GET, HEAD"})

    do_PUT = do_POST
    do_PATCH = do_POST
    do_DELETE = do_POST


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--port", type=int, default=DEFAULT_PORT, help="Port HTTP local"
    )
    args = parser.parse_args(argv)
    if not 0 <= args.port <= 65535:
        parser.error("--port doit être compris entre 0 et 65535.")
    root = Path(__file__).resolve().parents[1]
    try:
        server = CampaignServer(root, args.port)
    except OSError as exc:
        parser.exit(
            1,
            f"Port {args.port} indisponible ({exc.strerror}). "
            "Choisis un autre port avec --port.\n",
        )
    with server:
        print(
            f"Ouvre ce lien personnel dans ton navigateur :\n{server.session_url}",
            flush=True,
        )
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
