from pathlib import Path

import pytest

from tools import learn


@pytest.fixture
def stores(tmp_path, monkeypatch):
    root, primary, offline = (
        tmp_path / name for name in ("repo", "primary", "offline")
    )
    for directory in (root, primary, offline):
        directory.mkdir()
    # Exercise directory validation without requiring a second mount for pytest.
    device = learn._store_device

    def mounted_device(root, value, label):
        number = device(root, value, label)
        return number + 1 if value == str(offline) else number

    monkeypatch.setattr(learn, "_store_device", mounted_device)
    monkeypatch.setattr(learn, "_command_available", lambda command: command == "age")
    monkeypatch.setattr(
        learn, "_age_recipient_usable", lambda root, key: key == "age1" + "q" * 58
    )
    return root, primary, offline


def test_setup_retries_only_the_rejected_field(stores, monkeypatch, capsys):
    root, primary, offline = stores
    recipient = "age1" + "q" * 58
    answers = iter(
        [
            "bad alias",
            "",
            "",
            "",
            "age1" + "z" * 58,
            recipient,
            str(root),
            str(root.parent / "missing"),
            str(primary),
            str(primary),
            str(offline),
        ]
    )
    prompts = []

    def answer(prompt):
        prompts.append(prompt)
        return next(answers)

    monkeypatch.setattr("builtins.input", answer)
    config = learn.initialize_local_config(root, interactive=True)

    assert len(prompts) == 11
    assert prompts[0] == prompts[1]
    assert config["aliases"]["fedora"] == "fedora-lab"
    assert config["age_recipient"] == recipient
    assert config["raw_store"] == str(primary)
    assert config["offline_store"] == str(offline)
    assert learn.local_configuration_check(root).ok
    messages = capsys.readouterr().out
    for part in (
        "Alias Fedora",
        "chiffrement",
        "hors du dépôt",
        "dossier existant",
        "même système de fichiers",
    ):
        assert part in messages


def test_repair_keeps_existing_fields_and_only_prompts_for_offline(stores, monkeypatch):
    root, primary, offline = stores
    other = root.parent / "other"
    other.mkdir()
    config = {
        "aliases": {"fedora": "alpha", "ubuntu": "beta", "vps": "gamma"},
        "age_recipient": "age1" + "q" * 58,
        "editor": "custom",
        "raw_store": str(primary),
        "offline_store": str(other),
        "schema_version": 1,
        "created_at": "2026-01-02T03:04:05Z",
        "extension": [True],
    }
    path = learn.local_config_path(root)
    learn.atomic_json(path, config)
    diagnostic = learn.local_configuration_check(root)
    assert not diagnostic.ok
    assert "même système de fichiers" in diagnostic.detail
    assert "stockage hors ligne" in diagnostic.detail
    assert "make learn" in diagnostic.detail

    prompts = []

    def answer(prompt):
        prompts.append(prompt)
        return str(offline)

    monkeypatch.setattr("builtins.input", answer)
    updated = learn.initialize_local_config(root, interactive=True)
    assert len(prompts) == 1
    assert "hors ligne" in prompts[0]
    assert updated == learn.read_json(path) == {**config, "offline_store": str(offline)}
    assert learn.initialize_local_config(root, interactive=True) == updated
    assert len(prompts) == 1


@pytest.mark.parametrize("data", [b"{", b"[1]", b"\xff"])
def test_unreadable_configuration_is_preserved_and_diagnosed(tmp_path, data):
    path = learn.local_config_path(tmp_path)
    path.parent.mkdir()
    path.write_bytes(data)
    for interactive in (True, False):
        with pytest.raises(learn.LearningError, match="JSON valide"):
            learn.initialize_local_config(tmp_path, interactive=interactive)
    assert learn.main(["--repo-root", str(tmp_path), "doctor", "--local-only"]) == 2
    check = learn.local_configuration_check(tmp_path)
    assert not check.ok and check.blocking
    assert ".learning/local.json" in check.detail and "JSON" in check.detail
    assert path.read_bytes() == data


def test_missing_age_leaves_recipient_untouched(stores, monkeypatch):
    root, primary, offline = stores
    config = {
        "age_recipient": "age1" + "q" * 58,
        "aliases": {"fedora": "a", "ubuntu": "b", "vps": "c"},
        "raw_store": str(primary),
        "offline_store": str(offline),
    }
    path = learn.local_config_path(root)
    learn.atomic_json(path, config)
    monkeypatch.setattr(learn, "_command_available", lambda command: False)
    assert learn.initialize_local_config(root, interactive=True) == config
    check = learn.local_configuration_check(root)
    assert not check.ok and "Installe age" in check.detail
    assert learn.read_json(path) == config


def test_noninteractive_first_launch_leaves_configuration_to_learner(tmp_path: Path):
    assert learn.initialize_local_config(tmp_path, interactive=False) is None
    assert not learn.local_config_path(tmp_path).exists()
    check = learn.local_configuration_check(tmp_path)
    assert not check.ok and check.blocking and "make learn" in check.detail
