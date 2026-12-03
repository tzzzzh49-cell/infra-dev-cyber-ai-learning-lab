import json
import shutil
from pathlib import Path

import pytest

from tools import learn
from tools.campaign_catalog import build_catalog


@pytest.fixture
def checkout(tmp_path):
    source = Path(__file__).resolve().parents[2] / "curriculum"
    shutil.copytree(
        source,
        tmp_path / "curriculum",
        ignore=shutil.ignore_patterns(
            "ateliers",
            "v1.0.0",
            "v2.0.0",
        ),
    )
    return tmp_path


def test_catalog_is_usable_without_starting_the_cockpit(checkout, monkeypatch):
    def forbidden(*args, **kwargs):
        pytest.fail("A preview must not reconstruct progress or consult GitHub")

    monkeypatch.setattr(learn, "reconstruct_state", forbidden)
    monkeypatch.setattr(learn, "run", forbidden)
    data = build_catalog(checkout)
    assert not (checkout / ".learning").exists()
    assert data["official"] == {"completed": None, "active": None}
    assert [c["id"] for c in data["chapters"]] == list(range(15))
    assert len({c["place"] for c in data["chapters"]}) == 15
    missions = data["missions"]
    assert [m["id"] for m in missions] == [f"J{i:03}" for i in range(1, 391)]
    assert all(m["task"] and m["deliverable"] and m["check"] for m in missions)
    assert [m["scenario"] for m in missions] == [m["id"] for m in missions]
    first = missions[0]
    assert first["chapter"] == 0
    assert "périmètre" in first["objective"]
    assert "une page" in first["task"]
    assert "inventory/baseline.json" in first["deliverable"]
    assert "observation datée" in first["check"]
    assert missions[369]["chapter"] == 13
    assert missions[370]["chapter"] == 14
    assert "reconstruction d'une VM" in missions[370]["objective"]
    assert [m["id"] for m in missions if m["rest"]] == ["J390"]


@pytest.mark.parametrize("old", [False, True])
def test_cached_pin_and_blocked_consolidation(checkout, old):
    manifest, _ = learn.active_manifest(checkout)
    version = "2.1.0" if old else manifest["active_version"]
    pin = {
        "guide_version": version,
        "guide_sha256": manifest["versions"][version]["sha256"],
    }
    cached = learn.new_state()
    cached.update(
        active_day="J390",
        completed_days=["J001"],
        days={
            "J002": {**pin, "pr_url": "private field omitted from the response"},
            "J390": {"activation": {"kind": "blocked-day", "triggered_by": "J002"}},
        },
    )
    learn.atomic_json(learn.state_path(checkout), cached)
    snapshot = learn.state_path(checkout).read_bytes()
    data = build_catalog(checkout)
    assert learn.state_path(checkout).read_bytes() == snapshot
    assert data["official"] == {"completed": 1, "active": "J390"}
    assert "private field" not in json.dumps(data)
    standard, blocked = data["missions"][1], data["missions"][-1]
    assert blocked["id"] == "J390" and blocked["reprise"] and not blocked["rest"]
    for field in ("objective", "task", "deliverable", "check", "edition", "scenario"):
        assert blocked[field] == standard[field]
    assert blocked["edition"] == version
    assert blocked["scenario"] == (None if old else "J002")
    assert set(standard) == {
        "id",
        "chapter",
        "title",
        "objective",
        "task",
        "deliverable",
        "check",
        "edition",
        "scenario",
        "reprise",
        "rest",
    }


def test_checked_out_pin_survives_absent_cache_without_exposing_journal(checkout):
    manifest, _ = learn.active_manifest(checkout)
    digest = manifest["versions"]["2.1.0"]["sha256"]
    folder = checkout / "learning/days/J001"
    folder.mkdir(parents=True)
    (folder / "learner.md").write_text(
        f"# J001\n\n> Guide actif : 2.1.0 (`{digest}`)\n"
        "\n## Ma prévision\nPRIVATE-TEXT\n"
    )
    result = build_catalog(checkout)
    assert result["missions"][0]["edition"] == "2.1.0"
    assert result["missions"][0]["scenario"] is None
    assert "PRIVATE-TEXT" not in json.dumps(result)
    assert result["official"] == {"completed": None, "active": None}

    proof = {
        "day_id": "J001",
        "activation": {"kind": "audited-phase", "phase": 0},
        "guide": {"version": "2.1.0", "sha256": digest},
        "learner": "PRIVATE-DATA",
    }
    learn.atomic_json(folder / ".proof/proof.json", proof)
    assert result == build_catalog(checkout)
    proof["guide"]["sha256"] = "0" * 64
    learn.atomic_json(folder / ".proof/proof.json", proof)
    with pytest.raises(learn.LearningError):
        build_catalog(checkout)


def test_refuses_untrusted_activation_and_symlinked_state(checkout):
    state = learn.new_state()
    state["days"] = {
        "J371": {"activation": {"kind": "blocked-day", "triggered_by": "J372"}}
    }
    learn.atomic_json(learn.state_path(checkout), state)
    with pytest.raises(learn.LearningError):
        build_catalog(checkout)
    state_path = learn.state_path(checkout)
    state_path.unlink()
    state_path.symlink_to(checkout / "curriculum/active.json")
    with pytest.raises(learn.LearningError):
        build_catalog(checkout)
