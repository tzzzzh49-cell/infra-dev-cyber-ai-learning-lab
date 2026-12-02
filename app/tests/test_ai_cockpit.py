import subprocess
from pathlib import Path

import pytest

from tools import learn


@pytest.fixture
def guide(tmp_path: Path) -> Path:
    path = tmp_path / "curriculum/v3.0.0/guide.md"
    path.parent.mkdir(parents=True)
    path.write_text(
        "### JOUR 001 | PHASE 0\n"
        "#### Inventorier les actifs du lab\n"
        "**Objectif observable :** Dater les observations.\n"
        "**Objectif IA :** Comparer deux classements.\n"
        "**Question du tuteur.** Quelle mesure a changé de catégorie ?\n"
        "## Annexe A - Consolidations\n"
        "| 371 | 1 h 30 à 2 h | Rejouer une construction | Écart fermé. |\n"
        "| 390 | 1 h 30 à 2 h | Correction ou repos | Écart fermé. |\n"
        "#### Atelier IA J371\n"
        "**Objectif IA :** Vérifier les correspondances.\n"
        "#### Atelier IA J390\n"
        "**Objectif IA :** Mesurer une erreur finale.\n",
        encoding="utf-8",
    )
    return path


def test_cockpit_and_tutor_use_the_pinned_scenario(tmp_path, guide, monkeypatch):
    day = learn.parse_day(guide, "J001")
    journal = tmp_path / "learning/days/J001/learner.md"
    shown = learn.describe_workshop(tmp_path, day)
    link = "curriculum/v3.0.0/ateliers/index.html#J001"
    assert link in shown and "Comparer deux classements." in shown
    assert "60 min" in shown
    calls = []

    def codex(args, **kwargs):
        calls.append(args)
        return subprocess.CompletedProcess(args, 0)

    monkeypatch.setattr(learn, "_command_available", lambda command: command == "codex")
    monkeypatch.setattr(learn.subprocess, "run", codex)
    assert learn.launch_professor(tmp_path, day, journal, "Ma prévision") == 0
    prompt = calls[0][-1]
    assert link in prompt and "$aegis-professor" in prompt
    assert "prévision" in prompt and "cas autonome" in prompt
    assert "Quelle mesure a changé de catégorie ?" in prompt
    assert not journal.exists()


def test_consolidation_uses_triggered_variation_and_keeps_rest_optional(
    tmp_path, guide
):
    blocked = learn.activated_day_card(
        guide, "J390", {"kind": "blocked-day", "triggered_by": "J001"}
    )
    message = learn.describe_workshop(tmp_path, blocked)
    assert "#J001-reprise" in message and "Comparer deux classements." in message
    assert "45 à 60 min" in message and "repos" not in message
    completion = learn.activated_day_card(
        guide, "J390", {"kind": "pathway-completion", "triggered_by": "J370"}
    )
    message = learn.describe_workshop(tmp_path, completion)
    assert "#J390" in message and "Mesurer une erreur finale." in message
    assert "repos" in message


def test_workshop_index_lists_each_day_under_its_own_phase(tmp_path, guide):
    index = learn._workshop_roadmap(
        guide.read_text(encoding="utf-8"), str(guide.relative_to(tmp_path))
    )
    assert index.count("../curriculum/v3.0.0/ateliers/index.html#") == 3
    assert (
        index.index("Phase 0") < index.index("[J001]") < index.index("Consolidations")
    )
    assert index.index("Consolidations") < index.index("[J371]") < index.index("[J390]")
    assert "[J371]" in index and "Vérifier les correspondances." in index


def test_legacy_card_uses_only_the_pinned_guide(tmp_path):
    path = tmp_path / "curriculum/v2.1.0/guide.md"
    path.parent.mkdir(parents=True)
    text = "### JOUR 001 | PHASE 0\n#### Inventorier les actifs du lab\n"
    path.write_text(text, encoding="utf-8")
    day = learn.parse_day(path, "J001")
    assert learn.describe_workshop(tmp_path, day) == ""
    assert learn._workshop_roadmap(text, str(path.relative_to(tmp_path))) == ""


def test_learn_check_verifies_only_workshop_assets_declared_by_this_edition(
    tmp_path, monkeypatch, capsys
):
    guide = tmp_path / "guide.md"
    monkeypatch.setattr(learn, "active_manifest", lambda root: ({}, guide))
    guide.write_text("Ancienne édition.", encoding="utf-8")
    assert learn.validate_all(tmp_path) == 0
    assets = tmp_path / "ateliers"
    assets.mkdir()
    lines = ["### Empreintes du contenu des ateliers", ""]
    for name in ("debut.js", "milieu.js", "fin.js", "moteur.js"):
        script = assets / name
        script.write_text(f"// {name}\n", encoding="utf-8")
        lines.append(f"- `ateliers/{name}` — `{learn.sha256_file(script)}`")
    guide.write_text("\n".join(lines), encoding="utf-8")
    assert learn.validate_all(tmp_path) == 0

    guide.write_text("\n".join(lines[:-1]), encoding="utf-8")
    (assets / "debut.js").unlink()
    (assets / "fin.js").write_text("modifié", encoding="utf-8")
    assert learn.validate_all(tmp_path) == 1
    errors = capsys.readouterr().err
    assert "debut.js : fichier d’atelier manquant" in errors
    assert "fin.js : empreinte différente" in errors
    assert "moteur.js : une empreinte SHA-256 est requise" in errors
