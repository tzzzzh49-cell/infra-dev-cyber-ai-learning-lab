# Tutoriel de prise en main

Ce tutoriel explique comment utiliser ce dépôt pour apprendre avec le guide,
construire le lab et produire une preuve GitHub vérifiable.

## Démarrage express

- **Jouer la campagne et garder mon carnet.** Lance `make campagne`, puis ouvre le lien indiqué. [Découvrir la campagne](#jouer-la-campagne).
- **Choisir un atelier librement.** Ouvre le [sélecteur de journée](curriculum/v3.0.0/ateliers/index.html) dans ta copie locale décompressée.
- **Travailler sur ma journée officielle avec Codex.** Lis [l’exemple J001](#10-exemple--commencer-j001), puis [prépare ton poste](#2-ce-quil-faut-préparer). Lance `make learn` pour commencer ou reprendre dans le terminal.

### Jouer la campagne

Sur la machine où tu utilises ton navigateur, ouvre un terminal à la racine
de ta copie du dépôt. Python 3.11 ou plus récent, Make et un navigateur suffisent pour cette
première découverte.

```bash
make campagne
```

Si Python 3.11 ou plus récent est installé et que Make manque sur ton poste, la commande
équivalente depuis ce dossier est `python3 -m tools.campaign_server`.

Le serveur écoute sur `127.0.0.1:8766`. Ouvre **le lien complet affiché dans le
terminal**, qui contient une clé personnelle renouvelée à chaque lancement.
Garde ce terminal ouvert pendant ta séance et garde ce lien pour toi.

À l’accueil, choisis **Jouer ma première mission** pour ouvrir **Première alerte**,
l’initiation tirée de J007. Tu examines six temps de réponse
d’un service fictif, fais une prédiction et compares deux seuils d’alerte.
Essaie ensuite seul sur un cas inédit. Poursuis en J001 pour commencer le
parcours. La carte relie les lieux de la PME aux quatorze chapitres et aux
consolidations.

Lors d’une journée, réalise la mission technique dans ton propre terminal.
Dans l’atelier IA, compare les résultats de deux essais, puis explique le cas
inédit avec tes mots. Après le premier essai, ouvre **Préparer mon échange avec
Codex CLI**. Lance `codex` dans le terminal du dépôt, puis colle le résumé dans
la conversation. La touche **c** du cockpit officiel ouvre le professeur Codex
pour la journée active. Pour une journée officielle,
consigne ta prévision et tes observations dans le journal `learner.md` ouvert
par `make learn`.

Le carnet de campagne conserve ta progression dans le profil du navigateur
utilisé. Pour le retrouver plus tard, arrête le serveur avec **Ctrl+C**,
relance `make campagne` et ouvre le nouveau lien dans ce même profil. Pour
changer de navigateur ou conserver une copie, ouvre **Mon carnet** et choisis
**Exporter mon carnet**. Dans le nouveau profil, utilise **Importer un carnet**
et sélectionne le fichier JSON sauvegardé.
L’import remplace le carnet de ce profil. Si tu veux aussi garder le carnet
actuel, exporte-le avant l’import.
Si le navigateur signale que le stockage est indisponible, exporte le carnet
avant de fermer l’onglet.

## 1. Les règles essentielles

Avant toute manipulation, retiens ces six règles :

1. Le guide actif dans `curriculum/` est l'unique source d'apprentissage.
2. Tu écris toi-même toutes les réponses de ton fichier `learner.md`.
3. Tu fais une prévision avant de modifier le lab.
4. Tu exécutes une seule commande logique à la fois et tu observes son résultat.
5. Tu ne valides jamais une journée uniquement parce qu'une commande fonctionne.
6. Tu n'exécutes aucune action destructive, privilégiée ou facturable sans
   vérifier la cible, les conséquences et le retour arrière.

> Ce dépôt est public. Tout fichier, commit, issue et historique poussé sur
> GitHub doit être considéré comme visible par tous. Utilise uniquement les
> alias du lab et conserve secrets, preuves brutes, adresses réelles, noms DNS
> réels et chemins personnels hors du dépôt.

La fiche RNCP du site France Compétences ne doit pas être utilisée pour
compléter le guide. Si tu consultes une solution, une démonstration ou une autre
source, la tentative devient un entraînement non créditable. Le cockpit permet
ensuite de recommencer proprement depuis le guide.

Le parcours compte 370 journées principales et 20 consolidations. Une seule
journée est active à la fois et la durée de deux heures est un repère, pas une
limite. La progression publique n'est ni une note, ni une certification.

> État actuel du dépôt : seule la phase 0, de J001 à J010, est activée. Le
> cockpit refusera d'ouvrir une phase future tant que son audit et son
> versionnement ne seront pas terminés.

### Pratiquer l’IA pendant une séance

Si ton navigateur géré bloque l’ouverture des fichiers locaux, lance le petit
serveur de Python depuis la racine du dépôt. Garde ce terminal ouvert et saisis
`http://127.0.0.1:8765/` dans le navigateur. Les exercices restent sur ta
machine. Utilise Ctrl+C dans le terminal pour arrêter le serveur.

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory curriculum/v3.0.0/ateliers
```

Sur une journée de deux heures, garde une heure pour le sujet technique et
une heure pour l’atelier IA de la fiche. Une consolidation travaillée réserve
45 à 60 minutes à chacun des deux volets. La feuille de route indique la
capacité que tu vas exercer pour chaque journée.

1. **Prévoir (10 min).** Lis le cas fictif et les données de départ. En une
   phrase, annonce le résultat que tu attends et ce qui te fait le penser.
2. **Comparer (25 min).** Calcule un premier résultat, change un paramètre
   ou la requête, puis observe le deuxième résultat. Choisis un exemple qui
   explique la différence. Tu peux reprendre la question du professeur avec
   la touche `c` du cockpit et lui donner le résumé de tes essais.
3. **Réessayer seul (15 min).** Utilise le nouveau cas proposé par l’atelier.
   Prends une décision et justifie-la avant de vérifier. En cas d’écart,
   repère la mesure ou le passage qui aurait pu changer ta décision.
4. **Expliquer (10 min).** Dans la journée officielle, conserve ton
   interprétation et une limite du modèle dans ton propre journal. Le
   navigateur calcule les résultats localement. Le professeur utilise ta
   session Codex CLI habituelle.

Pour une journée déjà commencée, ouvre l’atelier indiqué par le cockpit de
cette journée. En consolidation après un blocage, le lien du cockpit reprend
le sujet bloqué avec une variante. Un essai libre dans le navigateur n’inscrit
aucune journée au registre des preuves.

## 2. Ce qu'il faut préparer

Ouvre un terminal dans ta copie du dépôt, dans le dossier contenant le
`Makefile` et ce tutoriel. Prépare les éléments suivants avant la saisie.

| Élément | À quoi il sert |
| --- | --- |
| Python 3, Make et Git | Lancer le cockpit et suivre les versions de ton travail. |
| GitHub CLI (`gh`) avec une session active et un dépôt public | Vérifier la visibilité du dépôt et suivre ta journée sur GitHub. |
| Éditeur de texte et Codex CLI (`codex`) | Ouvrir le journal à la rubrique demandée et, avec la touche `c`, consulter le professeur. |
| Signature Git personnelle au format SSH | Relier les jalons signés à ta clé personnelle. Charge la clé dans `ssh-agent` et configure sa clé publique et le fichier des signataires autorisés. |
| `age`, clé **publique** dédiée et GNU tar avec Zstandard | Archiver et chiffrer les preuves brutes avant leur stockage. La clé publique demandée commence par `age1`. |
| Trois alias SSH pseudonymes | Désigner le poste Fedora, la VM Ubuntu et le VPS. Les valeurs proposées sont `fedora-lab`, `ubuntu-lab` et `vps-lab`. |
| Deux dossiers existants hors du dépôt, sur des systèmes de fichiers distincts | Conserver une copie principale et une copie de secours hors ligne de chaque archive chiffrée. |

Le [contrat technique du cockpit](docs/learning-cockpit.md) détaille la
configuration de la signature personnelle. Pour obtenir le diagnostic complet
des prérequis, lance `make learn-doctor`.

Dans un terminal interactif, lance `make learn`. Le premier lancement demande
tes alias, ta clé publique `age` et les emplacements des deux dossiers. Le cockpit
enregistre ces réglages dans `.learning/local.json`, ignoré par Git. Fournis
uniquement les renseignements demandés, en gardant les clés privées et les
adresses réelles hors de ce fichier.

## 3. Démarrer ou reprendre une journée

Dans un terminal interactif, lance :

```bash
make learn
```

Lis d'abord le titre et l'objectif de la journée pour situer une éventuelle
demande de création d'issue publique sur GitHub. Le cockpit indique aussi ta
progression, le garde-fou et la prochaine action.

Lorsqu'une rubrique est attendue, appuie sur **Entrée** pour ouvrir
`learning/days/JNNN/learner.md` à cet endroit, ou sur **c** pour réfléchir
avec le professeur. `JNNN` désigne la journée affichée. Après chaque action,
relance `make learn` pour poursuivre. La [liste des touches](#7-comprendre-le-menu)
décrit les autres choix.

Si tu veux seulement afficher l'étape sans ouvrir l'éditeur :

```bash
python3 tools/learn.py run --no-editor
```

Pour afficher davantage de contexte provenant de la fiche active :

```bash
python3 tools/learn.py run --details
```

## 4. Utiliser le professeur Codex

Lorsque le menu du cockpit apparaît, appuie sur `c` pour lancer le professeur
Codex. Le cockpit lui transmet la journée, la référence exacte du guide et la
rubrique attendue.

Si tu ouvres Codex toi-même, demande explicitement :

```text
Utilise $aegis-professor pour reprendre ma journée active.
```

Le professeur peut :

- reformuler l'objectif du guide ;
- expliquer une option avant son premier usage ;
- poser une question courte ;
- lire des informations en lecture seule ;
- donner un indice après une erreur.

Le professeur ne doit pas rédiger `learner.md`, décider de ton statut ou
exécuter à ta place les mutations du lab.

## 5. Le cycle simple d'une journée

Une journée suit toujours le même enchaînement.

### Étape A — Lire avant d'agir

Lis l'objectif, la cible, le garde-fou et le rollback demandé. Ne modifie encore
rien.

### Étape B — Écrire ta prévision

Complète `Ma prévision` avec ce que tu penses observer et pourquoi. Écris avec
tes propres mots. Il n'est pas nécessaire d'avoir raison : la comparaison entre
ta prévision et le résultat fait partie de l'apprentissage.

Relance ensuite :

```bash
make learn
```

Le cockpit prépare le premier jalon Git, appelé `prediction`.

### Étape C — Suivre une commande à la fois

Le cockpit affiche une commande provenant de la fiche active. Avant de
l'exécuter :

1. identifie sa cible ;
2. explique les options nouvelles ;
3. vérifie si elle modifie quelque chose ;
4. rappelle le rollback prévu.

Exécute la commande toi-même, observe la sortie et son code retour, puis écris
le résultat utile dans `Mes observations`. Ne copie pas une transcription
complète du terminal.

Relance `make learn` après chaque étape. Le cockpit ne passe à la commande
suivante que lorsque la rubrique attendue a été complétée.

### Étape D — Expliquer et tester

Complète progressivement les rubriques demandées :

- `Mon explication` ;
- `Test positif` ;
- `Refus attendu` ;
- `Rollback` ;
- `Erreur utile`, si une erreur significative a été corrigée ;
- `Synthèse personnelle sans notes` ;
- les résumés et assertions destinés à la publication.

Le guide indique si un test, un refus ou un rollback est obligatoire, pertinent
ou non applicable pour la journée.

Quand les commandes et rubriques requises sont terminées, le cockpit prépare le
jalon `attempt`. Ce commit inclut le journal et les livrables du lab prévus par
la journée.

### Étape E — Choisir ton statut

Tu es la seule personne autorisée à choisir le statut du journal :

- `En cours` : tu continues normalement ;
- `À reprendre` : le résultat doit être retravaillé ;
- `Bloqué` : tu ne peux plus progresser proprement ;
- `Validé` : tu sais refaire et expliquer ce qui était demandé.

Écrire `Statut: Validé` ne suffit pas à terminer la journée. Il faut aussi une
CI conforme et une revue Codex `ready`.

### Étape F — Sceller le résultat final

Après ton verdict, la preuve et la revue, le cockpit prépare le jalon `final`.
La chaîne Git attendue est directe :

```text
baseline → prediction → attempt → final
```

Cette chaîne permet de distinguer ce que tu avais prévu, ce que tu as réellement
fait et le résultat que tu as décidé de présenter.

## 6. Exécuter les commandes Git proposées

Le cockpit ne cache pas les mutations Git. Il affiche une seule commande à la
fois, généralement dans cet ordre :

```text
git add ...
git commit ...
git push ...
```

Exécute exactement la commande affichée, puis relance :

```bash
make learn
```

Ne crée pas de commit intermédiaire entre deux jalons et ne modifie pas le plan
de checkpoint. La branche quotidienne doit être fusionnée sans squash afin de
préserver les trois jalons.

Le cockpit crée ou réconcilie l'issue, la branche quotidienne et la draft PR.
La journée suivante reste verrouillée tant que la PR n'est pas fusionnée et que
les trois conditions suivantes ne sont pas réunies :

- ton statut est `Validé` ;
- la CI est `Conforme` ;
- la revue Codex est `ready`.

## 7. Comprendre le menu

Lorsque le cockpit attend une rubrique, **Entrée** ouvre ton journal et **c**
lance le professeur. Si tu saisis une touche inconnue, le menu s'affiche de
nouveau pour te laisser choisir.

| Touche | Action |
| --- | --- |
| `Entrée` | Ouvrir le journal à la rubrique attendue |
| `c` | Lancer le professeur Codex |
| `d` | Afficher les détails de la fiche |
| `p` | Mettre la séance en pause |
| `a` | Déclarer l'usage d'une aide extérieure |
| `b` | Archiver une preuve brute chiffrée |
| `r` | Recommencer une tentative uniquement depuis le guide |
| `u` | Rouvrir un jalon final devenu obsolète |

Déclarer une aide extérieure avec `a` ne supprime rien. La tentative est classée
comme entraînement. L'option `r` archive ensuite ce travail et crée une branche
propre depuis la baseline antérieure.

## 8. Conserver une preuve brute

Une preuve brute peut être un fichier de résultat utile produit pendant le lab.
Pour l'archiver, utilise l'option `b` du menu et indique son chemin.

Le cockpit :

1. crée une archive chiffrée ;
2. l'enregistre dans les deux stockages configurés hors du dépôt ;
3. vérifie les deux empreintes ;
4. conserve seulement un identifiant opaque et un SHA-256 dans Git.

Ne place jamais dans Git une clé privée, un jeton, une adresse réelle, une
archive brute ou une transcription complète du terminal.

## 9. Que faire en cas de problème ?

### Le premier lancement est refusé

Exécute :

```bash
make learn-doctor
```

Lis le nom du contrôle bloquant et la correction proposée. Pour un réglage
local invalide, relance `make learn` dans un terminal et corrige le champ
indiqué. Vérifie le résultat avec `make learn-doctor`, puis reprends la séance
avec `make learn`.

### Je suis bloqué depuis 30 minutes

Arrête les changements. Conserve l'erreur exacte, écris trois hypothèses et
choisis `Statut: Bloqué`. Le parcours activera une journée de consolidation sans
donner de crédit à une solution extérieure.

### J'ai utilisé une solution ou une autre source

Relance `make learn`, choisis `a`, puis utilise `r` lorsque tu es prêt à
recommencer uniquement depuis le guide.

### Mon final est devenu obsolète

Utilise l'option `u` ou la commande affichée par le cockpit :

```bash
python3 tools/learn.py reopen-final JNNN
```

Remplace `JNNN` par la journée active. N'efface pas manuellement les anciens
commits ou les reçus de réouverture.

### J'ai fermé le terminal ou perdu le cache local

Relance simplement :

```bash
make learn
```

La progression est reconstruite depuis les preuves versionnées et les branches
distantes valides.

### Git affiche des changements inattendus

Commence par une observation sans mutation :

```bash
git status --short
```

Ne lance ni reset destructif, ni suppression en masse. Identifie d'abord les
fichiers et demande de l'aide si leur origine n'est pas claire.

## 10. Exemple : commencer J001

Après les contrôles du poste, voici les repères que tu verras pour une
première journée dont le journal est encore vide.

| Dans le cockpit | Pour J001 |
| --- | --- |
| Journée et objectif | Définir le périmètre, les règles de sécurité et le journal de bord. |
| Garde-fou | Observer le poste Fedora, la VM Ubuntu, le VPS et le dépôt en lecture seule autant que possible. Garder les services dans leur état initial. |
| Prochaine rubrique | **Ma prévision** |

Ton premier geste est d'appuyer sur **Entrée** pour ouvrir
`learning/days/J001/learner.md` à **Ma prévision**. Avant la première commande,
écris ce que tu penses observer et pourquoi. Si tu veux discuter de la consigne,
appuie sur **c** dans le menu pour demander un indice au professeur Codex.

Enregistre ton texte, puis relance `make learn`. Suis l'action indiquée par le
cockpit. Lorsqu'il te présente un contrôle de J001, exécute-le puis note le
résultat utile dans **Mes observations**. Tu construis ainsi une photographie
datée de ton lab. La procédure complète, ses livrables et ses contrôles
figurent dans la [fiche J001 du guide](curriculum/v3.0.0/Guide_370_jours_RNCP41996_Secure_AI_Ops_pas_a_pas.md#jour-001--phase-0---jour-01--semaine-1-j1).

Pour démarrer cette séance dans ton terminal, passe à la [préparation du poste](#2-ce-quil-faut-préparer).

## 11. Où trouver les informations ?

| Besoin | Fichier ou commande |
| --- | --- |
| Jouer la campagne et reprendre mon carnet | `make campagne` |
| Reprendre la journée officielle | `make learn` |
| Diagnostiquer les prérequis | `make learn-doctor` |
| Guide actif | [`curriculum/active.json`](curriculum/active.json) |
| Fiche pédagogique | [`Guide_370_jours_RNCP41996_Secure_AI_Ops_pas_a_pas.md`](curriculum/v3.0.0/Guide_370_jours_RNCP41996_Secure_AI_Ops_pas_a_pas.md) |
| Journal de la journée | `learning/days/JNNN/learner.md` |
| Vue des 390 journées | [`learning/roadmap.md`](learning/roadmap.md) |
| Correspondance guide/lab | [`learning/lab-map.yml`](learning/lab-map.yml) |
| Aide technique du dépôt | `make help-dev` |
| Contrat technique du cockpit | [`docs/learning-cockpit.md`](docs/learning-cockpit.md) |

Les fichiers `.proof/`, les outils du cockpit, le guide et les workflows sont
des mécanismes de contrôle. Ne les modifie pas pendant une journée
d'apprentissage.

## 12. Checklist de fin de séance

Avant de fermer le terminal, vérifie :

- [ ] J'ai écrit avec mes propres mots.
- [ ] J'ai utilisé uniquement le guide pour la tentative créditable.
- [ ] J'ai expliqué la cible et les options avant l'action.
- [ ] J'ai conservé le résultat utile sans copier tout le terminal.
- [ ] J'ai testé le résultat et le rollback lorsque la fiche le demande.
- [ ] J'ai déclaré toute aide extérieure.
- [ ] J'ai exécuté uniquement les commandes Git proposées.
- [ ] J'ai relancé `make learn` pour enregistrer l'état courant.

Pour reprendre plus tard, une seule commande suffit :

```bash
make learn
```
