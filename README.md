# Secure AI Ops Learning Lab

[![CI](https://github.com/tzzzzh49-cell/infra-dev-cyber-ai-learning-lab/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/tzzzzh49-cell/infra-dev-cyber-ai-learning-lab/actions/workflows/ci.yml)

Ce dépôt permet d'apprendre en construisant un lab d'infrastructure sécurisé et
de produire des preuves GitHub vérifiables.

Il sert de fil rouge à **AegisOps Twin** : une plateforme Secure AI Ops
progressivement capable d'observer Linux, le réseau et PostgreSQL, puis de
produire des hypothèses sourcées avec validation humaine.

## Commencer ici

**Commence par la campagne dans ton navigateur.** Télécharge le dépôt depuis
GitHub avec **Code → Download ZIP** et décompresse-le, ou utilise ta copie
Git existante. Dans le dossier qui contient le `Makefile`, lance la commande
suivante avec Python 3.11 ou plus récent et Make installés.

```bash
make campagne
```

Ouvre le lien personnel affiché dans le terminal. La mission d’initiation J007 dure
environ dix minutes. Tu décides quand signaler un service trop lent. Tu compares
deux réglages sur six relevés fictifs et tu essaies seul sur un nouveau cas.
Poursuis ensuite avec J001. Ton carnet reste dans ton navigateur pour la
prochaine séance. [Lancer la campagne et sauvegarder le carnet](TUTORIEL.md#jouer-la-campagne).

**Pour pratiquer librement**, ouvre le [sélecteur d’ateliers](curriculum/v3.0.0/ateliers/index.html)
dans ta copie décompressée. Tu peux choisir directement une journée et refaire
son exercice hors ligne. [Ouvrir les ateliers sur ta machine](TUTORIEL.md#pratiquer-lia-pendant-une-séance).

Les 370 journées principales consacrent chacune **une heure à la pratique de
l’IA et une heure au sujet technique**. Les consolidations travaillées gardent
cette répartition. Pour travailler avec le professeur Codex et conserver tes
preuves dans le parcours officiel, suis ces étapes.

1. **[Voir ma première séance](TUTORIEL.md#10-exemple--commencer-j001)**. Découvre l'objectif de J001, lis ce que le cockpit affiche et repère la première rubrique à rédiger.
2. **[Préparer mon poste](TUTORIEL.md#2-ce-quil-faut-préparer)**. Rassemble les prérequis, puis ouvre un terminal à la racine de ta copie du dépôt.
3. **Reprendre ma journée**. Lance la même commande à chaque visite.

```bash
make learn
```

Le cockpit te montre l'objectif et le garde-fou de la journée active. Lorsque
la prochaine étape est une rubrique du journal, appuie sur **Entrée** pour
l'ouvrir dans ton éditeur, ou sur **c** pour réfléchir avec le professeur Codex.
Tu rédiges toi-même tes observations. Relance `make learn` pour poursuivre.

## Se repérer

| Je veux… | Point d'entrée |
| --- | --- |
| voir la suite du parcours | [Feuille de route](learning/roadmap.md) |
| situer un fichier dans le dépôt | [Carte du dépôt](docs/repository-map.md) |
| comprendre l'architecture du lab | [Architecture](docs/architecture.md) |
| développer, tester ou exploiter le lab | `make help-dev` et [documentation technique](docs/README.md) |

## Contrat d'apprentissage

- Le guide actif versionné dans `curriculum/` est l'unique source
  d'enseignement et d'évaluation.
- La fiche France Compétences n'est pas une source d'apprentissage.
- Seul l'apprenant rédige `learner.md` et écrit `Statut: Validé`.
- Une tentative aidée par une autre source ou une démonstration est un
  entraînement ; elle doit être reconstruite depuis un état propre pour devenir
  créditable.
- Une journée passe seulement avec le statut de l'apprenant, une CI conforme et
  une revue Codex `ready`.
- La progression publique est `journées conformes / 390`. Ce n'est ni une note,
  ni une certification, ni une déclaration d'expertise.

Pour une séance de professorat, invoquer explicitement `$aegis-professor`. Les
tâches Codex ordinaires ne déclenchent aucun rituel pédagogique.

## Ce que contient le lab

Le support technique existant est conservé : API FastAPI, Docker Compose,
diagnostics système et réseau en lecture seule, Ansible, CI de qualité et de
sécurité, procédures VPS, mTLS, OIDC et sauvegardes Restic. Ces éléments sont des
candidats à auditer ; ils ne donnent aucun crédit automatique.

La correspondance entre le guide et le dépôt se trouve dans
[`learning/lab-map.yml`](learning/lab-map.yml). La roadmap est générée depuis la
version active du guide dans [`learning/roadmap.md`](learning/roadmap.md).

## Maintenance du lab

Pour tester la campagne après une modification, lance `make test-campagne` avec
Python 3.12 et Node.js 22.7 ou plus récent. La commande vérifie l’accès local au
serveur, le chargement de la page et de ses ressources, le catalogue des 390
missions, les calculs des ateliers et la sauvegarde, l’export et l’import du
carnet.

Les commandes techniques restent disponibles sans encombrer le parcours :

```bash
make help-dev
make check
```

La documentation d'architecture et d'exploitation reste indexée dans
[`docs/README.md`](docs/README.md). Les anciens journaux d'apprentissage sont
conservés dans `docs/archive/legacy-learning/` comme archives non canoniques.
