# Cursus versionné

Ce dossier contient la source pédagogique officielle. Il ne contient ni la
progression quotidienne, ni les sorties du lab.

## Source de vérité

[`active.json`](active.json) désigne la version active du guide, son empreinte
SHA-256 et les phases auditées. Le cockpit lit ce manifeste automatiquement.

L’édition 3.0.0 associe un [atelier local](v3.0.0/ateliers/index.html)
à chaque journée. Les jeux de données fictifs, les options du modèle et les
cas à résoudre sont distribués avec cette édition. Depuis la copie locale,
ouvre le fichier dans un navigateur pour commencer.

- une nouvelle journée utilise la version active du guide ;
- une tentative épinglée à une version `superseded-creditable` conserve sa fiche et le périmètre d’audit de cette version ;
- les versions historiques ou remplacées restent immuables ;
- une évolution suit la politique SemVer décrite dans `active.json`.

Les comptes rendus de contrôle des phases vivent dans `audits/`.

Pour suivre le parcours, utiliser [`../learning/README.md`](../learning/README.md)
ou lancer `make learn` depuis la racine.
