"""Read-only projection of the learning guide for the local campaign."""

from __future__ import annotations

import re
from functools import cache
from pathlib import Path
from typing import Any

from tools import learn

# The place and scene frame the guide's technical objectives for the fictional SME.
LOCATIONS = (
    (
        "Bureau des opérations",
        "Les deux sites partagent un portail de support. Avant de le faire "
        "évoluer, l’équipe te confie l’inventaire et ses premières décisions.",
    ),
    (
        "Atelier des systèmes",
        "Le poste et les serveurs doivent pouvoir être reconstruits. Les "
        "administrateurs attendent des procédures qu’un collègue puisse rejouer.",
    ),
    (
        "Salle des liaisons",
        "Un ticket arrive du second site. Les équipes veulent comprendre le "
        "trajet d’une requête et localiser un incident entre les deux bureaux.",
    ),
    (
        "Ferme de virtualisation",
        "Les machines du portail changent d’hôte. L’équipe prépare la capacité, "
        "les dépendances et la reprise de service.",
    ),
    (
        "Bureau des habilitations",
        "De nouveaux collègues rejoignent la PME. Le support doit pouvoir "
        "attribuer les bons accès, puis les retirer lors d’un départ.",
    ),
    (
        "Salle des données",
        "Les incidents du portail sont conservés dans PostgreSQL. L’équipe veille "
        "à leur intégrité et prépare leur restauration.",
    ),
    (
        "Atelier d’automatisation",
        "Deux sites appliquent la même politique. Une recette reproductible doit "
        "permettre de repérer une dérive avant sa généralisation.",
    ),
    (
        "Chaîne de livraison",
        "Une nouvelle version du portail est attendue. Il faut assembler, "
        "vérifier et pouvoir retirer la livraison.",
    ),
    (
        "Centre de support",
        "Les alertes et les tickets arrivent de plusieurs équipes. Le support "
        "doit relier le symptôme à une observation avant d’agir.",
    ),
    (
        "Cellule de gestion des risques",
        "La direction examine les risques de la PME. Tes observations doivent "
        "permettre de choisir les mesures et leurs responsables.",
    ),
    (
        "Site de secours",
        "Une restauration doit respecter les engagements pris auprès des deux "
        "sites. L’équipe vérifie les sauvegardes et l’ordre de reprise.",
    ),
    (
        "Salle du cluster",
        "Le portail rejoint une plateforme Kubernetes légère. L’exploitation doit "
        "comprendre son état et pouvoir revenir à une version connue.",
    ),
    (
        "Laboratoire de l’assistant IA",
        "Le support expérimente un assistant sur des données fictives. Il lui "
        "faut des sources vérifiables et des limites explicites.",
    ),
    (
        "Salle de démonstration",
        "Les responsables des deux sites veulent voir le résultat. Tu relies "
        "chaque décision présentée à une réalisation et à sa vérification.",
    ),
    (
        "Bureau de reprise",
        "Une difficulté à éclaircir ou la fin du parcours ramène l’équipe ici "
        "pour reprendre un cas et vérifier ce qui a changé.",
    ),
)

DAY_IDS = tuple(f"J{n:03}" for n in range(1, learn.TOTAL_DAYS + 1))
DAY_SET = frozenset(DAY_IDS)


def _field(pattern: str, section: str) -> str:
    match = re.search(pattern, section, re.MULTILINE)
    if not match:
        raise learn.LearningError("Rubrique technique absente de la fiche du guide.")
    return " ".join(match[1].replace("`", "").split())


def _sections(guide: Path) -> tuple[dict[str, str], list[str], dict[str, tuple]]:
    text = guide.read_text(encoding="utf-8")
    headings = list(re.finditer(r"^### JOUR (\d{3})\b", text, re.MULTILINE))
    blocks = {}
    for i, heading in enumerate(headings):
        end = headings[i + 1].start() if i + 1 < len(headings) else len(text)
        blocks["J" + heading[1]] = text[heading.start() : end].split("\n## ", 1)[0]
    phases = re.findall(r"^## Phase \d+ - (.+)$", text, re.MULTILINE)
    appendix = text.partition("\n## Annexe A -")[2].split("\n## ", 1)[0]
    rows = {
        "J" + n: (title.strip(), check.strip())
        for n, title, check in re.findall(
            r"^\| (\d{3}) \| [^|]+\| ([^|]+) \| ([^|]+) \|$", appendix, re.MULTILINE
        )
    }
    if set(blocks) | set(rows) != DAY_SET or len(phases) != len(LOCATIONS) - 1:
        raise learn.LearningError("Le guide de campagne est incomplet.")
    return blocks, phases, rows


def _read_mission(guide_data, key: str, edition: str, workshops: bool) -> dict:
    blocks, _, rows = guide_data
    if key in rows:
        title, check = rows[key]
        return dict(
            title=title,
            objective=title,
            task=title,
            deliverable="Preuve corrigée ou reprise planifiée selon la fiche.",
            check=check,
            edition=edition,
            scenario=key if workshops else None,
        )
    text = blocks[key]
    title = _field(r"^#### ([^\n]+)", text)
    objective = _field(r"^\*\*Objectif observable :\*\* (.+)$", text)
    if workshops:
        task = _field(r"^#### Travail technique[^\n]*\n\s*([^\n]+)", text)
        deliverable = _field(r"^\*\*Livrable technique\.\*\* (.+)$", text)
        check = _field(r"^\*\*Vérification technique\.\*\* (.+)$", text)
    else:
        task = _field(r"^3\. (.+)$", text.partition("#### Procédure guidée")[2])
        deliverable = _field(r"^\| Livrable \| ([^|]+) \|", text)
        check = _field(r"^\*\*Terminé quand :\*\* (.+)$", text)
    return dict(
        title=title,
        objective=objective,
        task=task,
        deliverable=deliverable,
        check=check,
        edition=edition,
        scenario=key if workshops else None,
    )


def _safe_file(path: Path) -> bool:
    # Private files behind symlinks are outside this projection's allowlist,
    # including when the symlink points elsewhere within the checkout.
    if path.resolve() != path:
        raise learn.LearningError("Lien symbolique refusé dans le suivi de campagne.")
    return path.is_file()


def _merge_fact(facts: dict, key: str, value: Any) -> None:
    if value is not None:
        if key in facts and facts[key] != value:
            raise learn.LearningError("Les métadonnées de la séance se contredisent.")
        facts[key] = value


def _local_snapshot(root: Path) -> tuple[dict, dict]:
    summary = {"completed": None, "active": None}
    facts = {}
    state_file = learn.state_path(root)
    if _safe_file(state_file):
        state = learn.read_json(state_file)
        done = state.get("completed_days")
        active = state.get("active_day")
        entries = state.get("days")
        if (
            not isinstance(done, list)
            or not all(isinstance(item, str) and item in DAY_SET for item in done)
            or len(set(done)) != len(done)
            or (
                active is not None
                and (not isinstance(active, str) or active not in DAY_SET)
            )
            or not isinstance(entries, dict)
        ):
            raise learn.LearningError("Cache officiel du cockpit invalide.")
        # load_state() can reconstruct from Git on a cache miss. This GET only
        # validates the snapshot that it has read, using the cockpit's local checks.
        learn._validate_cached_state_authority(root, state)
        summary = {"completed": len(done), "active": active}
        for day_id, entry in entries.items():
            if day_id not in DAY_SET or not isinstance(entry, dict):
                raise learn.LearningError("Journée invalide dans le cache du cockpit.")
            facts[day_id] = {
                k: entry[k]
                for k in ("guide_version", "guide_sha256", "activation")
                if entry.get(k) is not None
            }

    days = root / "learning/days"
    if days.resolve() != days:
        raise learn.LearningError("Chemin de suivi de campagne invalide.")
    for day in days.glob("J[0-9][0-9][0-9]"):
        if day.name not in DAY_SET:
            continue
        row = facts.setdefault(day.name, {})
        proof = day / ".proof/proof.json"
        if _safe_file(proof):
            data = learn.read_json(proof)
            pin = data.get("guide")
            if (
                data.get("day_id") != day.name
                or not isinstance(pin, dict)
                or not isinstance(pin.get("version"), str)
                or not isinstance(pin.get("sha256"), str)
            ):
                raise learn.LearningError("Métadonnées de preuve invalides.")
            _merge_fact(row, "guide_version", pin.get("version"))
            _merge_fact(row, "guide_sha256", pin.get("sha256"))
            _merge_fact(row, "activation", data.get("activation"))
        activation = day / ".proof/activation.json"
        if _safe_file(activation):
            receipt = learn.read_json(activation)
            if (
                receipt.get("day_id") != day.name
                or receipt.get("schema_version") != 1
                or not isinstance(receipt.get("activation"), dict)
            ):
                raise learn.LearningError("Reçu d’activation invalide.")
            _merge_fact(row, "activation", receipt.get("activation"))
        # Before the first proof, the notebook's generated header is the pin.
        # Read only its header; no learner answer is needed by the campaign.
        journal = day / "learner.md"
        if _safe_file(journal):
            with journal.open(encoding="utf-8") as stream:
                header = "".join(stream.readline(2048) for _ in range(3))
            pin = learn.learner_guide_identity(header)
            if not pin:
                raise learn.LearningError("Édition absente de l’en-tête du journal.")
            _merge_fact(row, "guide_version", pin[0])
            _merge_fact(row, "guide_sha256", pin[1])
    return facts, summary


def build_catalog(root: Path) -> dict:
    root = root.resolve()
    manifest, active_guide = learn.active_manifest(root)
    edition = manifest["active_version"]
    facts, official = _local_snapshot(root)

    @cache
    def load(guide: Path):
        blocks, phases, rows = _sections(guide)
        has_workshops = bool(learn.AI_OBJECTIVE.search(blocks["J001"]))
        return (blocks, phases, rows), has_workshops

    @cache
    def pinned_path(version, digest, phase):
        return learn.registered_guide(root, manifest, version, digest, phase=phase)

    active_data, _ = load(active_guide)
    chapters = [
        {"id": i, "title": title, "place": place, "brief": brief}
        for i, (title, (place, brief)) in enumerate(
            zip([*active_data[1], "Consolidations"], LOCATIONS, strict=True)
        )
    ]
    missions = []
    for day_id in DAY_IDS:
        phase = learn.phase_for_day(day_id)
        row = facts.get(day_id, {})
        act = row.get("activation")
        source = day_id
        if act is not None:
            if not isinstance(act, dict):
                raise learn.LearningError("Activation du cockpit invalide.")
            if phase is not None:
                if act != {"kind": "audited-phase", "phase": phase}:
                    raise learn.LearningError("Phase de la séance incohérente.")
            elif act.get("kind") == "blocked-day":
                source = act.get("triggered_by")
                if (
                    not isinstance(source, str)
                    or source not in DAY_SET
                    or learn.phase_for_day(source) is None
                ):
                    raise learn.LearningError(
                        "Journée source de consolidation invalide."
                    )
            elif (
                act.get("kind") != "pathway-completion"
                or act.get("triggered_by") != "J370"
            ):
                raise learn.LearningError("Mode de consolidation invalide.")
        pin = {k: row[k] for k in ("guide_version", "guide_sha256") if k in row}
        if source != day_id:
            for field in ("guide_version", "guide_sha256"):
                _merge_fact(pin, field, facts.get(source, {}).get(field))
        version = pin.get("guide_version", edition)
        path = active_guide
        if pin:
            digest = pin.get("guide_sha256")
            if (
                not isinstance(digest, str)
                or not isinstance(version, str)
                or "guide_version" not in pin
            ):
                raise learn.LearningError("Épinglage de séance incomplet.")
            path = pinned_path(version, digest, learn.phase_for_day(source))
        data, workshops = load(path)
        mission = _read_mission(data, source, version, workshops)
        reprise = source != day_id
        if reprise:
            mission["title"] = f"Consolidation de {source} — {mission['title']}"
        mission.update(
            id=day_id,
            chapter=phase if phase is not None else 14,
            reprise=reprise,
            rest=day_id == "J390" and not reprise,
        )
        missions.append(mission)
    return {
        "edition": edition,
        "chapters": chapters,
        "missions": missions,
        "official": official,
    }
