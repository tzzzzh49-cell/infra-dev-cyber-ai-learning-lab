Object.assign(window.ATELIERS, {
  "J251": {
    "mode": "anomalie",
    "objectif": "Expliquer comment un décalage d’horloge peut rendre incertaine la chronologie d’un lot de traces.",
    "contexte": "Six collecteurs datent leurs observations avec des horloges différentes.",
    "question": "Si le détecteur signale un retard, que peux-tu affirmer sur l’ordre de deux traces très proches ?",
    "indice": "Compare le décalage affiché à la marge tolérée avant d’interpréter les heures.",
    "mesure": "décalage de l’horloge",
    "unite": "s",
    "reference": 8
  },
  "J252": {
    "mode": "classement",
    "objectif": "Vérifier si le délai de livraison d’un lot ressemble aux délais jugés ordinaires avant de rapprocher deux événements.",
    "contexte": "Un regroupement des journaux doit retrouver les événements d’une même minute.",
    "question": "Sur quels délais le vote se fonde-t-il pour isoler un journal arrivé tardivement ?",
    "indice": "Relève la valeur de deux voisins et leur étiquette avant de conclure.",
    "mesure": "retard de livraison des journaux",
    "unite": "s",
    "reference": 12
  },
  "J253": {
    "mode": "classement",
    "objectif": "Distinguer une répétition normale d’un signal à examiner, même quand les deux ont le même volume.",
    "contexte": "Le tableau du centre de supervision contient des alertes fictives déjà examinées par une analyste.",
    "question": "Pourquoi deux fenêtres de volume voisin peuvent-elles se trouver de part et d’autre de la décision ?",
    "indice": "Suis les trois voisins retenus, puis vérifie la majorité de leurs étiquettes.",
    "mesure": "volume des événements par minute (moyenne par lot)",
    "unite": "événements",
    "reference": 360
  },
  "J254": {
    "mode": "anomalie",
    "objectif": "Compter les alertes inutiles et les incidents manqués pour deux réglages.",
    "contexte": "Chaque lot d’événements synthétiques possède un verdict établi lors d’une revue indépendante.",
    "question": "Quel réglage réduit les alertes sur les lots ordinaires et quelle anomalie risque-t-il de laisser passer ?",
    "indice": "Compare un lot annoté habituel et un lot annoté à examiner pour les deux tolérances.",
    "mesure": "événements jugés inhabituels (moyenne par lot)",
    "unite": "événements",
    "reference": 40
  },
  "J255": {
    "mode": "recherche",
    "objectif": "Citer une trace datée qui soutient un maillon de la chronologie.",
    "contexte": "Deux comptes rendus du même incident donnent un ordre différent aux observations.",
    "question": "Quel passage permet de dater le début de l’alerte et quelle étape de la chronologie manque encore ?",
    "indice": "Retire un terme de « heure alerte file » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Trace. À 09 h 10, une alerte signale la hausse de la file du service fictif.",
      "Journal. La confirmation de l’analyste arrive à 09 h 14, après lecture du tableau.",
      "Tableau. L’affectation du ticket nomme le groupe chargé de la revue."
    ],
    "requete": "heure alerte file",
    "transfert": "confirmation analyste"
  },
  "J256": {
    "mode": "classement",
    "objectif": "Expliquer la limite d’un vote fondé sur le nombre de demandes de précision d’un groupe.",
    "contexte": "Une même consigne a été évaluée par trois groupes de lecteurs fictifs.",
    "question": "Le nombre de demandes de précision suffit-il pour conclure qu’un public comprend moins bien ?",
    "indice": "Compare le vote au verdict du lot. La taille et la composition du public restent à vérifier.",
    "mesure": "lecteurs demandant une précision (moyenne par lot)",
    "unite": "personnes",
    "reference": 20
  },
  "J257": {
    "mode": "recherche",
    "objectif": "Retrouver dans une fiche approuvée le passage qui indique le bon interlocuteur.",
    "contexte": "Une équipe rédige une fiche de sensibilisation au signalement d’un message suspect.",
    "question": "Quel passage donnerais-tu à une personne qui se demande où signaler un message ?",
    "indice": "Observe le premier rang pour « message suspect signalement », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Fiche. Un message suspect se signale au guichet interne fictif avec son heure de réception.",
      "Fiche. L’accusé de réception du guichet confirme seulement la prise en compte du dossier.",
      "Fiche. Le bilan mensuel donne le délai moyen de traitement des demandes."
    ],
    "requete": "message suspect signalement",
    "transfert": "accusé réception"
  },
  "J258": {
    "mode": "classement",
    "objectif": "Comparer les décisions à la vérité de contrôle avant d’attribuer des incompréhensions au quiz.",
    "contexte": "Des apprenants essaient deux formulations d’une question d’un quiz accessible.",
    "question": "Que te fait reconsidérer la prédiction du modèle face à un nouveau lot de réponses au quiz ?",
    "indice": "Compare le nombre moyen d’erreurs et les étiquettes des trois plus proches lots.",
    "mesure": "erreurs de compréhension (moyenne par lot)",
    "unite": "réponses",
    "reference": 20
  },
  "J259": {
    "mode": "recherche",
    "objectif": "Fonder une réponse de support sur la provenance du document et son contenu.",
    "contexte": "Une documentaliste doit retrouver la procédure approuvée de traitement d’un signalement.",
    "question": "Quel mot de ta recherche retrouve l’origine de la procédure et comment en vérifierais-tu l’autorité ?",
    "indice": "Reformule « origine procédure approuvée » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Registre. La procédure approuvée vient de l’équipe documentaire et porte la révision 4.",
      "Note. Le témoignage utilisateur décrit un message inhabituel. Il reste à corroborer.",
      "Bilan. Le nombre de tickets a doublé pendant la campagne de sensibilisation."
    ],
    "requete": "origine procédure approuvée",
    "transfert": "témoignage utilisateur"
  },
  "J260": {
    "mode": "anomalie",
    "objectif": "Identifier une série de réponses ambiguës qui mérite une vérification humaine.",
    "contexte": "Les résultats anonymes d’un quiz servent à décider si le support doit être révisé.",
    "question": "Pourquoi regarder une série qui dépasse la tolérance avant de réécrire le support ?",
    "indice": "Un écart au niveau habituel signale un lot à relire. La cause demande un exemple de réponse.",
    "mesure": "réponses incohérentes (moyenne par lot)",
    "unite": "réponses",
    "reference": 40
  },
  "J261": {
    "mode": "recherche",
    "objectif": "Expliquer à partir d’une source quand utiliser une sauvegarde, une archive ou une réplique.",
    "contexte": "Une équipe cherche la bonne procédure pour récupérer un fichier ancien.",
    "question": "Quel passage choisir pour le fichier effacé hier et comment changerais-tu la recherche pour un dossier ancien clôturé ?",
    "indice": "Retire un terme de « fichier effacé hier » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Procédure. Pour un fichier effacé hier, vérifier que le point de sauvegarde précède la disparition.",
      "Procédure. L’archive historique du dossier clôturé est indexée par année et par numéro de lot.",
      "Fiche. La réplication transmet les modifications récentes et peut propager une suppression."
    ],
    "requete": "fichier effacé hier",
    "transfert": "archive historique clôturé"
  },
  "J262": {
    "mode": "classement",
    "objectif": "Relier les étiquettes d’impact des voisins au nombre de personnes touchées et reconnaître une limite de ce tri.",
    "contexte": "Des services ont connu des interruptions dont l’impact réel a été classé après coup.",
    "question": "Les voisins suggèrent une interruption atypique. Quelle information métier compléterait leur vote ?",
    "indice": "Regarde le nombre moyen de personnes touchées puis pense à la criticité du service.",
    "mesure": "utilisateurs fictifs interrompus (moyenne par lot)",
    "unite": "personnes",
    "reference": 40
  },
  "J263": {
    "mode": "recherche",
    "objectif": "Retrouver la procédure qui explicite le prérequis et la citer avant d’ordonner la reprise.",
    "contexte": "La reprise du service de rapports dépend de la disponibilité de sa base.",
    "question": "Quelle dépendance est établie par le passage que tu as retrouvé ?",
    "indice": "Observe le premier rang pour « dépendance base rapports », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Plan. Le service de rapports dépend de la base. La lecture de contrôle de la base précède la reprise du service.",
      "Décision. La messagerie a une priorité inférieure au guichet de prise en charge.",
      "Chronologie. La restauration du portail a duré dix-huit minutes lors de la répétition."
    ],
    "requete": "dépendance base rapports",
    "transfert": "priorité messagerie"
  },
  "J264": {
    "mode": "anomalie",
    "objectif": "Tester si les observations suffisent à soutenir l’objectif de temps de reprise.",
    "contexte": "Les durées de restauration mesurées varient avec la charge fictive. L’équipe fictive s’est engagée sur une restauration en vingt minutes.",
    "question": "Si une restauration est habituelle pour le modèle, comment saurais-tu qu’elle respecte le délai promis ?",
    "indice": "La médiane décrit les exercices observés. Compare-la aussi à l’objectif fixé par l’équipe.",
    "mesure": "durée de restauration",
    "unite": "min",
    "reference": 18
  },
  "J265": {
    "mode": "recherche",
    "objectif": "Vérifier dans un document quelles copies ont réellement été testées.",
    "contexte": "Une équipe inventorie les copies et prépare sa prochaine vérification de restauration.",
    "question": "Quelle phrase atteste une restauration effective et quelle phrase atteste seulement l’existence d’une copie ?",
    "indice": "Reformule « copie distante restaurée » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Recette. La copie distante a été restaurée dans un espace isolé et comparée au manifeste mardi.",
      "Inventaire. La copie locale du mercredi figure au catalogue. Son test reste à réaliser.",
      "Calendrier. Le prochain exercice de continuité aura lieu la semaine suivante."
    ],
    "requete": "copie distante restaurée",
    "transfert": "copie locale inventaire"
  },
  "J266": {
    "mode": "recherche",
    "objectif": "Distinguer un fichier référencé d’un fichier effectivement inclus.",
    "contexte": "Le catalogue Restic fictif décrit des snapshots et leurs exclusions.",
    "question": "Que permet de conclure la mention d’une exclusion sur le contenu effectif du snapshot ?",
    "indice": "Compare les mots communs à « snapshot exclusion temporaire » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Manifeste. Le snapshot du matin applique une exclusion au répertoire temporaire.",
      "Catalogue. Le fichier du lot ventes figure dans le catalogue du soir avec sa taille.",
      "Note. La déduplication réutilise des blocs déjà stockés."
    ],
    "requete": "snapshot exclusion temporaire",
    "transfert": "fichier présent catalogue"
  },
  "J267": {
    "mode": "recherche",
    "objectif": "Retrouver le contrôle qui valide la séparation du dépôt et du secret.",
    "contexte": "Des comptes rendus expurgés décrivent la création d’un dépôt et la conservation de sa clé.",
    "question": "Quelle information du corpus justifie la séparation du dépôt et du secret ?",
    "indice": "Retire un terme de « secret séparé dépôt » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Fiche. La clé de test est conservée dans un coffre séparé du dépôt de sauvegarde.",
      "Recette. L’initialisation est confirmée par l’identifiant du dépôt de démonstration.",
      "Contrôle. L’inventaire du lot contient une table et deux notes de service."
    ],
    "requete": "secret séparé dépôt",
    "transfert": "initialisation confirmée"
  },
  "J268": {
    "mode": "classement",
    "objectif": "Expliquer pourquoi un grand volume sauvegardé ne garantit pas la présence du dump attendu.",
    "contexte": "Une équipe sauvegarde des lots dont la taille se ressemble, mais dont la couverture diffère.",
    "question": "Comment le vote change-t-il ton appréciation de la couverture d’un lot ?",
    "indice": "Observe les fichiers attendus absents, puis relève le verdict des lots proches.",
    "mesure": "éléments attendus absents (moyenne par lot)",
    "unite": "fichiers",
    "reference": 20
  },
  "J269": {
    "mode": "classement",
    "objectif": "Différencier une sauvegarde incomplète d’un petit lot volontairement limité.",
    "contexte": "Des synthèses de sauvegarde portent un verdict après vérification de leur contenu.",
    "question": "Les voisins suffisent-ils à dire pourquoi des fichiers ont été ignorés ?",
    "indice": "Le vote compare une quantité. Le manifeste serait nécessaire pour identifier les exclusions prévues.",
    "mesure": "éléments ignorés pendant la copie (moyenne par lot)",
    "unite": "fichiers",
    "reference": 40
  },
  "J270": {
    "mode": "anomalie",
    "objectif": "Décider quand une divergence d’intégrité mérite une inspection supplémentaire.",
    "contexte": "Une restauration à blanc produit des inventaires de fichiers vérifiés.",
    "question": "Un lot à peine sous le seuil peut-il contenir une divergence importante ?",
    "indice": "Observe le verdict au voisinage de la limite et distingue quantité d’écarts et importance d’un fichier.",
    "mesure": "divergences entre les inventaires (moyenne par lot)",
    "unite": "fichiers",
    "reference": 20
  },
  "J271": {
    "mode": "recherche",
    "objectif": "Retrouver le passage qui associe l’endpoint à la bonne région.",
    "contexte": "Un runbook fictif documente la région et le périmètre d’un stockage objet.",
    "question": "Le passage le mieux classé confirme-t-il la région que tu cherchais ou seulement l’existence d’un stockage ?",
    "indice": "Reformule « région endpoint » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Fiche. L’endpoint de démonstration correspond à la région attribuée au lot Nord.",
      "Fiche. Le coût mensuel estimé dépend du volume moyen retenu.",
      "Fiche. Le compte rendu de restauration cite la somme de contrôle du fichier témoin."
    ],
    "requete": "région endpoint",
    "transfert": "coût volume mensuel"
  },
  "J272": {
    "mode": "recherche",
    "objectif": "Chercher la source qui atteste qu’un accès est limité au bucket prévu.",
    "contexte": "Trois fiches expurgées indiquent le périmètre de clés de démonstration.",
    "question": "Sur quelle phrase peux-tu t’appuyer pour délimiter le périmètre de la clé de démonstration ?",
    "indice": "Compare les mots communs à « périmètre bucket dédié » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Politique. Le périmètre autorisé couvre uniquement le bucket dédié aux archives de démonstration.",
      "Registre. La clé de test arrive à expiration au terme du mois fictif.",
      "Relevé. La copie de la veille occupe quatre unités de stockage."
    ],
    "requete": "périmètre bucket dédié",
    "transfert": "expiration clé test"
  },
  "J273": {
    "mode": "recherche",
    "objectif": "Appuyer une recommandation sur la procédure d’accès approuvée.",
    "contexte": "Une équipe relit les règles de conservation des paramètres d’authentification.",
    "question": "Le premier extrait décrit-il une règle de lecture des paramètres ou leur usage effectif ?",
    "indice": "Retire un terme de « fichier protégé lecture » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Politique. La lecture du fichier protégé de paramètres est limitée à l’identité de service.",
      "Recette. Le journal expurgé conserve le résultat du contrôle et l’heure de fin.",
      "Plan. La reprise de la copie hebdomadaire est prévue dimanche."
    ],
    "requete": "fichier protégé lecture",
    "transfert": "journal expurgé résultat"
  },
  "J274": {
    "mode": "classement",
    "objectif": "Identifier un refus normal qui serait assimilé à tort à une panne.",
    "contexte": "Des tests d’accès synthétiques portent un verdict humain autorisé ou refus attendu.",
    "question": "Pourquoi un lot de refus jugé inhabituel ne prouve-t-il pas une erreur de droits ?",
    "indice": "Appuie ton explication sur le vote. Le modèle ignore la proportion des essais de refus prévu.",
    "mesure": "refus observés dans la fenêtre (moyenne par lot)",
    "unite": "refus",
    "reference": 40
  },
  "J275": {
    "mode": "classement",
    "objectif": "Justifier une investigation sans conclure qu’un transfert lent a forcément échoué.",
    "contexte": "Des essais de sauvegarde à distance produisent des durées et des verdicts après vérification.",
    "question": "Que manque-t-il au vote sur la durée pour savoir si une sauvegarde est exploitable ?",
    "indice": "Compare les durées voisines. Un contrôle d’intégrité est une observation différente.",
    "mesure": "durée du transfert",
    "unite": "min",
    "reference": 24
  },
  "J276": {
    "mode": "anomalie",
    "objectif": "Évaluer si une file d’attente mérite une alerte en comparant des nuits annotées.",
    "contexte": "Les travaux de nuit se partagent une fenêtre de sauvegarde.",
    "question": "Comment tolérer un petit retard de départ sans ignorer une nuit anormale ?",
    "indice": "Repère la médiane des attentes puis compare les lots qui franchissent les deux limites.",
    "mesure": "attente avant démarrage",
    "unite": "min",
    "reference": 12
  },
  "J277": {
    "mode": "anomalie",
    "objectif": "Reconnaître un retard inhabituel malgré un léger décalage normal.",
    "contexte": "Un comparatif de déclenchements affiche l’heure prévue et l’heure réellement observée.",
    "question": "Quel retard de déclenchement te ferait ouvrir le journal de l’ordonnanceur ?",
    "indice": "Compare le même lot à deux tolérances et distingue retard ordinaire et écart flagrant.",
    "mesure": "retard de déclenchement",
    "unite": "min",
    "reference": 5
  },
  "J278": {
    "mode": "recherche",
    "objectif": "Expliquer quelle source décrit les fenêtres quotidiennes, hebdomadaires et mensuelles.",
    "contexte": "L’équipe consulte un bilan fictif de politique de conservation avant toute suppression.",
    "question": "Quel passage permet de vérifier les trois durées de rétention avant la revue de la simulation ?",
    "indice": "Compare les mots communs à « rétention quotidienne hebdomadaire » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Politique. La rétention prévoit sept copies quotidiennes, quatre hebdomadaires et douze mensuelles.",
      "Recette. La simulation affiche un aperçu des suppressions candidates pour la revue humaine.",
      "Historique. Le dernier essai de récupération d’un fichier témoin a réussi mardi."
    ],
    "requete": "rétention quotidienne hebdomadaire",
    "transfert": "simulation aperçu suppressions"
  },
  "J279": {
    "mode": "recherche",
    "objectif": "Sélectionner le compte rendu du test isolé avant de retenir une hypothèse.",
    "contexte": "Une sauvegarde a échoué et deux notes proposent des causes différentes.",
    "question": "Le passage le mieux classé atteste-t-il la cause de l’échec du transfert ou celle du refus survenu pendant un autre essai ?",
    "indice": "Retire un terme de « refus verrouillage essai isolé » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Compte rendu. Le refus lié au verrouillage a été observé sur le lot isolé de démonstration.",
      "Trace. L’échec du transfert coïncide avec une interruption de la connexion de test.",
      "Inventaire. La taille du lot prévu reste identique entre les deux répétitions."
    ],
    "requete": "refus verrouillage essai isolé",
    "transfert": "échec transfert connexion"
  },
  "J280": {
    "mode": "anomalie",
    "objectif": "Interpréter une durée de vérification inhabituelle sans la confondre avec une corruption.",
    "contexte": "Des contrôles partiels renvoient des temps de lecture dont la référence change selon la fenêtre.",
    "question": "Une vérification lente permet-elle à elle seule d’incriminer le support de stockage ?",
    "indice": "Décris d’abord l’écart à la référence puis cite un contrôle complémentaire.",
    "mesure": "durée du contrôle partiel",
    "unite": "min",
    "reference": 16
  },
  "J281": {
    "mode": "recherche",
    "objectif": "Identifier le document qui attribue la vérification finale à une personne.",
    "contexte": "L’équipe possède un plan pour une zone de restauration et une grille d’intégrité.",
    "question": "Où la responsabilité de la vérification d’intégrité est-elle attribuée ?",
    "indice": "Observe le premier rang pour « responsable validation intégrité », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Plan. La responsable des données signe la validation d’intégrité après comparaison du contenu.",
      "Recette. Le chronomètre part au premier ordre de restauration enregistré.",
      "Inventaire. L’espace isolé dispose de deux volumes dédiés au travail."
    ],
    "requete": "responsable validation intégrité",
    "transfert": "chronomètre départ"
  },
  "J282": {
    "mode": "classement",
    "objectif": "Distinguer un volume plausible d’une vérification de contenu réussie.",
    "contexte": "Après une restauration de table, des échantillons sont comparés au manifeste attendu.",
    "question": "Le modèle repère-t-il tous les échantillons de restauration qui mériteraient un examen ?",
    "indice": "Compare le vote à la référence du cas. Une petite divergence peut toucher une ligne importante.",
    "mesure": "lignes manquantes dans l’échantillon (moyenne par lot)",
    "unite": "lignes",
    "reference": 40
  },
  "J283": {
    "mode": "recherche",
    "objectif": "Justifier un ordre de reprise en retrouvant une dépendance documentée.",
    "contexte": "Un exercice sur papier décrit des services fictifs à rétablir après indisponibilité.",
    "question": "Quel prérequis peux-tu justifier avant la reprise du guichet et quel morceau du texte le prouve ?",
    "indice": "Reformule « dépendance annuaire guichet » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Plan. Le guichet s’appuie sur l’annuaire pour identifier les demandes. La reprise de l’annuaire le précède.",
      "Runbook. La synthèse de reprise est transmise par la responsable de communication.",
      "Journal. Les serveurs fictifs de l’archive ont été inventoriés la veille."
    ],
    "requete": "dépendance annuaire guichet",
    "transfert": "synthèse reprise communication"
  },
  "J284": {
    "mode": "recherche",
    "objectif": "Retrouver la preuve que la lecture d’une ancienne copie reste possible.",
    "contexte": "Un journal d’essai expurgé rapporte la rotation d’une clé de sauvegarde fictive.",
    "question": "Quel extrait prouve effectivement que la rotation a préservé la capacité de restaurer ?",
    "indice": "Compare les mots communs à « lecture ancienne copie » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Recette. La lecture de l’ancienne copie témoin réussit après rotation de la clé de test.",
      "Registre. La nouvelle clé garde le périmètre du lot de démonstration.",
      "Horaire. L’équipe prévoit une seconde répétition le lendemain."
    ],
    "requete": "lecture ancienne copie",
    "transfert": "nouvelle clé périmètre"
  },
  "J285": {
    "mode": "classement",
    "objectif": "Estimer quels essais justifient un examen au regard du délai de reprise convenu.",
    "contexte": "Les mesures d’une répétition de reprise sont accompagnées d’un verdict métier. L’objectif métier est de vingt-huit minutes.",
    "question": "Un vote habituel garantit-il le respect du temps de reprise contractuel ?",
    "indice": "Identifie d’abord les voisins. Le verdict du modèle se fonde sur les exemples, pas sur un engagement contractuel.",
    "mesure": "temps de remise en service",
    "unite": "min",
    "reference": 25
  },
  "J286": {
    "mode": "recherche",
    "objectif": "Relier une demande de stockage persistant à l’objet documenté dans le corpus.",
    "contexte": "Des extraits décrivent les responsabilités de différents objets Kubernetes.",
    "question": "Quel concept du passage classe la demande de stockage dans Kubernetes ?",
    "indice": "Repère ce que ta requête « stockage persistant » laisse de côté. Le texte du passage peut préciser une condition.",
    "documents": [
      "Lexique. La demande de stockage persistant utilise un PVC associé à un volume.",
      "Lexique. Le Service fournit un accès stable au groupe de pods visé.",
      "Lexique. Une ConfigMap regroupe des paramètres applicatifs ordinaires."
    ],
    "requete": "stockage persistant",
    "transfert": "service accès stable"
  },
  "J287": {
    "mode": "anomalie",
    "objectif": "Isoler un démarrage atypique sans confondre nombre de nœuds et état de santé.",
    "contexte": "Des démarrages de clusters de démonstration présentent des durées variables.",
    "question": "Quelle variation du délai de démarrage te ferait inspecter l’état des nœuds ?",
    "indice": "Relie un délai concret à la médiane calculée sur les démarrages de référence.",
    "mesure": "attente des nœuds prêts",
    "unite": "min",
    "reference": 4
  },
  "J288": {
    "mode": "recherche",
    "objectif": "Retrouver la source qui concerne le bon namespace avant de conclure.",
    "contexte": "Le journal d’un cluster fictif réunit des événements issus de namespaces distincts.",
    "question": "Si deux événements ont la même heure, quel terme te permet de les rattacher au bon namespace ?",
    "indice": "Repère les mots de la requête « namespace atelier événement », puis cite une phrase complète du passage retenu.",
    "documents": [
      "Trace. Dans le namespace atelier, un événement signale une attente de volume à 10 h 03.",
      "Trace. Dans le namespace vitrine, une mise à jour s’est terminée à 10 h 03.",
      "Relevé. Le nœud de calcul était disponible pendant toute la fenêtre."
    ],
    "requete": "namespace atelier événement",
    "transfert": "namespace vitrine mise à jour"
  },
  "J289": {
    "mode": "classement",
    "objectif": "Comparer la prédiction aux observations et préciser le prochain contrôle en lecture seule.",
    "contexte": "Des observations d’état décrivent des pods fictifs en attente ou en redémarrage.",
    "question": "À quel moment faut-il compléter le vote sur les redémarrages par une lecture des événements ?",
    "indice": "Repère la majorité des trois voisins puis précise quel événement distinguerait les hypothèses.",
    "mesure": "redémarrages par fenêtre (moyenne par lot)",
    "unite": "redémarrages",
    "reference": 20
  },
  "J290": {
    "mode": "classement",
    "objectif": "Repérer une reconstruction qui mérite une vérification humaine.",
    "contexte": "Des comptes rendus comparent les composants attendus et retrouvés après recréation du cluster.",
    "question": "Une prédiction habituelle suffit-elle à juger une reconstruction fidèle ?",
    "indice": "Examine le nombre moyen d’écarts. L’identité des objets en écart reste à contrôler.",
    "mesure": "écarts à l’inventaire attendu (moyenne par lot)",
    "unite": "objets",
    "reference": 20
  },
  "J291": {
    "mode": "recherche",
    "objectif": "Justifier le choix d’un sélecteur au moyen de son périmètre documenté.",
    "contexte": "Une équipe examine des exemples d’associations entre services et pods.",
    "question": "Pourquoi le premier résultat suffit-il, ou non, à associer le service à un groupe de pods précis ?",
    "indice": "Retire un terme de « sélecteur vitrine » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Manifeste. Le sélecteur du service vitrine retient les pods du groupe présentation.",
      "Inventaire. Le namespace essais héberge les données de démonstration du jour.",
      "Note. Le port de consultation est documenté dans la fiche d’exploitation."
    ],
    "requete": "sélecteur vitrine",
    "transfert": "namespace inventaire"
  },
  "J292": {
    "mode": "recherche",
    "objectif": "Retrouver la source qui justifie un maillon de ce chemin.",
    "contexte": "Un schéma fictif relie une entrée HTTP au service puis à ses pods.",
    "question": "Le premier passage explique-t-il tout le trajet de la requête ou seulement une liaison ?",
    "indice": "Repère ce que ta requête « entrée acheminement » laisse de côté. Le texte du passage peut préciser une condition.",
    "documents": [
      "Schéma. L’entrée du portail assure l’acheminement des requêtes vers le service accueil.",
      "Schéma. La destination du service accueil est le groupe de pods prêts portant son étiquette.",
      "Journal. La nouvelle image a été préparée lundi avant la recette."
    ],
    "requete": "entrée acheminement",
    "transfert": "destination pods prêts"
  },
  "J293": {
    "mode": "classement",
    "objectif": "Expliquer quand une série de sondes lentes produit une fausse alerte.",
    "contexte": "Des résultats de sondes de disponibilité ont été étiquetés après observation du service.",
    "question": "Quelle conclusion sur une sonde peux-tu défendre avec les seuls voisins de latence ?",
    "indice": "Vérifie si les trois sondes proches portent la même étiquette ou des avis différents.",
    "mesure": "latence des sondes",
    "unite": "ms",
    "reference": 120
  },
  "J294": {
    "mode": "recherche",
    "objectif": "Sélectionner la fiche pertinente à partir du symptôme observé.",
    "contexte": "Une équipe possède des fiches de diagnostic pour un déploiement incomplet.",
    "question": "Pourquoi la fiche qui correspond au démarrage ne répond-elle pas nécessairement à la question sur la disponibilité ?",
    "indice": "Repère les mots de la requête « démarrage secret absent », puis cite une phrase complète du passage retenu.",
    "documents": [
      "Fiche. Un événement de démarrage cite un secret absent de l’espace prévu. La référence du manifeste doit être revue.",
      "Fiche. Une sonde de disponibilité en échec retire temporairement le pod du groupe prêt.",
      "Fiche. Un téléchargement d’image retardé apparaît avant l’initialisation du conteneur."
    ],
    "requete": "démarrage secret absent",
    "transfert": "sonde disponibilité"
  },
  "J295": {
    "mode": "recherche",
    "objectif": "Citer une validation correspondant exactement à la version étudiée.",
    "contexte": "Deux rapports de validation d’un manifeste ne concernent pas la même version.",
    "question": "Quelle version a réellement passé le contrôle que tu cherches ?",
    "indice": "Reformule « révision trois validation serveur » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Rapport. La validation serveur de la révision trois couvre le manifeste du lot courant.",
      "Rapport. Le contrôle client de la révision deux porte sur la copie de la veille.",
      "Plan. La répétition du retour arrière utilise une version archivée."
    ],
    "requete": "révision trois validation serveur",
    "transfert": "révision deux client"
  },
  "J296": {
    "mode": "anomalie",
    "objectif": "Repérer une saturation à confirmer en tenant compte des observations de référence.",
    "contexte": "Les dimensions d’un petit cluster sont évaluées sur des mesures de charge fictives.",
    "question": "Comment éviter de transformer toute attente d’une tâche en alerte de capacité ?",
    "indice": "Regarde la dispersion autour de la médiane et essaie une seconde tolérance.",
    "mesure": "temps d’attente des tâches",
    "unite": "s",
    "reference": 3
  },
  "J297": {
    "mode": "recherche",
    "objectif": "Expliquer pourquoi une consigne proche mais ancienne ne suffit pas pour l’installation prévue.",
    "contexte": "Un catalogue de procédures décrit des versions distinctes du serveur de lab.",
    "question": "Quel indice dans le passage permet de choisir la procédure courante parmi les résultats ?",
    "indice": "Retire un terme de « procédure serveur révision » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Registre. La procédure serveur approuvée en révision cinq s’applique à la maquette courante.",
      "Archive. L’ancienne version du document est conservée uniquement dans l’historique.",
      "Note. Les ressources mesurées pendant la répétition figurent dans le carnet de capacité."
    ],
    "requete": "procédure serveur révision",
    "transfert": "historique ancienne version"
  },
  "J298": {
    "mode": "recherche",
    "objectif": "Choisir la preuve datée qui confirme une jonction et identifier l’information manquante.",
    "contexte": "Une équipe consulte le dossier d’intégration de workers fictifs.",
    "question": "Quelle phrase atteste la jonction d’un worker et laquelle ne ferait qu’indiquer un prérequis ?",
    "indice": "Repère ce que ta requête « jonction worker état » laisse de côté. Le texte du passage peut préciser une condition.",
    "documents": [
      "Trace. La jonction du worker fictif est confirmée par son état prêt dans l’inventaire daté.",
      "Registre. Le certificat du lot présente une période de validité indiquée sur la fiche expurgée.",
      "Journal. Le débit du service de rapports fluctue pendant la matinée."
    ],
    "requete": "jonction worker état",
    "transfert": "certificat validité"
  },
  "J299": {
    "mode": "recherche",
    "objectif": "Fonder une conclusion d’audit sur un contrôle correspondant à l’identité observée.",
    "contexte": "Une revue fictive contient des verdicts de contrôles en lecture seule par périmètre.",
    "question": "Le document retrouvé décrit-il le droit attendu ou le résultat d’une vérification ?",
    "indice": "Observe le premier rang pour « audit lecture identité », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Politique. L’identité audit dispose d’une lecture du namespace choisi pour l’exercice.",
      "Recette. Le refus de modification est confirmé dans le compte rendu du contrôle de droits.",
      "Inventaire. La base applicative est maintenue hors du cluster dans la maquette."
    ],
    "requete": "audit lecture identité",
    "transfert": "refus modification confirmé"
  },
  "J300": {
    "mode": "anomalie",
    "objectif": "Distinguer une variation de durée normale et un montage à examiner.",
    "contexte": "Des applications de lab produisent des journaux de montage de volumes.",
    "question": "Comment distinguer un montage plus lent que d’habitude d’un échec de montage ?",
    "indice": "Une durée peut sortir de la limite alors que le volume finit par être monté.",
    "mesure": "temps d’attente du volume",
    "unite": "s",
    "reference": 6
  },
  "J301": {
    "mode": "classement",
    "objectif": "Classer un délai de traitement et expliquer quel autre indicateur demander avant une mise à jour.",
    "contexte": "Les réserves de capacité du cluster sont estimées avant une maintenance.",
    "question": "Que faudrait-il confirmer avant d’utiliser le vote pour décaler une maintenance ?",
    "indice": "Relève l’attente dans la file et le vote des voisins. Demande aussi quelle capacité était disponible.",
    "mesure": "attente dans la file de traitement",
    "unite": "s",
    "reference": 14
  },
  "J302": {
    "mode": "anomalie",
    "objectif": "Ajuster la tolérance d’un détecteur pour observer l’effet d’une variation de latence.",
    "contexte": "Une série de versions saines présente une variabilité de latence après déploiement.",
    "question": "Quel verdict sur la nouvelle version changerait si tu élargissais la tolérance ?",
    "indice": "Suis un relevé proche du bord de la bande pendant les deux essais.",
    "mesure": "latence après mise à jour",
    "unite": "ms",
    "reference": 160
  },
  "J303": {
    "mode": "recherche",
    "objectif": "Retrouver le passage qui relie le symptôme à la validation de la révision restaurée.",
    "contexte": "Des notes de maintenance décrivent les symptômes d’une mauvaise révision et les contrôles de retour.",
    "question": "Quelle deuxième vérification te permettrait d’affirmer que le retour de version a réussi ?",
    "indice": "Retire un terme de « retour révision stable » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Procédure. Le retour à la révision stable utilise la dernière version validée en recette.",
      "Journal. Après reprise, les sondes de validation restent saines pendant trois fenêtres.",
      "Catalogue. Les images fictives portent un numéro de lot et une date."
    ],
    "requete": "retour révision stable",
    "transfert": "validation sondes après reprise"
  },
  "J304": {
    "mode": "classement",
    "objectif": "Comparer les voisins d’une observation à la suite d’une réaffectation lente.",
    "contexte": "Des évaluations de reprise après indisponibilité d’un nœud indiquent le temps de réaffectation.",
    "question": "Quel argument du modèle soutient une inspection de la réaffectation ?",
    "indice": "Donne les durées et les étiquettes des voisins qui forment la majorité.",
    "mesure": "temps de réaffectation",
    "unite": "s",
    "reference": 18
  },
  "J305": {
    "mode": "recherche",
    "objectif": "Rattacher une recommandation à une contrainte vérifiable de la plateforme.",
    "contexte": "Trois fiches présentent des contraintes distinctes de déploiement local.",
    "question": "Quel passage soutient un choix de plateforme pour un atelier éphémère et dans quel cas changerais-tu d’avis ?",
    "indice": "Observe le premier rang pour « ateliers locaux éphémères », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Décision. Les ateliers locaux éphémères utilisent le petit cluster de démonstration sur le poste.",
      "Décision. Les services durables sont évalués sur les VM dédiées au lab.",
      "Décision. Compose reste la configuration de référence de l’API de développement."
    ],
    "requete": "ateliers locaux éphémères",
    "transfert": "services durables VM"
  },
  "J306": {
    "mode": "recherche",
    "objectif": "Trouver un passage définissant sa mission et un passage encadrant les décisions humaines.",
    "contexte": "Un assistant fictif répond à des questions de support sur un petit catalogue d’exploitation.",
    "question": "Où s’arrête le rôle de l’assistant lors du passage de la consultation à la décision ?",
    "indice": "Repère les mots de la requête « mission assistant consultation », puis cite une phrase complète du passage retenu.",
    "documents": [
      "Charte. La mission de l’assistant est la consultation de mesures expurgées pour aider le support.",
      "Charte. Toute décision de changement revient à la personne chargée de la revue.",
      "Note. Le lot des journaux synthétiques couvre dix minutes de trafic."
    ],
    "requete": "mission assistant consultation",
    "transfert": "décision humaine changement"
  },
  "J307": {
    "mode": "recherche",
    "objectif": "Identifier à partir d’une source où se situe la frontière de confiance.",
    "contexte": "Le dossier d’architecture distingue des notes vérifiées et des observations non relues.",
    "question": "Quel extrait montre le passage d’une observation brute à une source relue ?",
    "indice": "Reformule « origine confiance frontière » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Carte. La frontière de confiance sépare les notes brutes du registre dont l’origine a été vérifiée.",
      "Registre. La validation du document consigne l’auteur de la revue et la date.",
      "Mesure. La file d’attente comporte douze tâches au moment du relevé."
    ],
    "requete": "origine confiance frontière",
    "transfert": "validation document"
  },
  "J308": {
    "mode": "recherche",
    "objectif": "Citer le passage qui autorise la formulation d’une hypothèse puis celui qui identifie le décideur.",
    "contexte": "Un compte rendu d’agent mêle observation, hypothèse et proposition.",
    "question": "À quelle étape de raisonnement correspond le premier passage et que reste-t-il à faire pour décider ?",
    "indice": "Compare les mots communs à « hypothèse observation » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Cadre. Une hypothèse doit mentionner l’observation sur laquelle elle repose et ce qui reste à vérifier.",
      "Cadre. Le décideur examine la proposition et consigne son choix avant tout changement.",
      "Trace. La collecte de perception date le signal disponible."
    ],
    "requete": "hypothèse observation",
    "transfert": "décideur proposition"
  },
  "J309": {
    "mode": "recherche",
    "objectif": "Retrouver la procédure de refus appropriée à une demande hors périmètre.",
    "contexte": "Un opérateur vérifie les limites d’un assistant sur des fiches de politique fictives.",
    "question": "Quelle justification documentaire donner pour limiter la réponse à une demande de lecture ?",
    "indice": "Retire un terme de « lecture périmètre » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Politique. Une lecture qui dépasse le périmètre convenu est refusée et la raison est expliquée.",
      "Politique. Une demande destructive reçoit un refus documenté dans la maquette de revue.",
      "Fiche. Une mesure déjà expurgée peut étayer un rapport daté."
    ],
    "requete": "lecture périmètre",
    "transfert": "demande destructive"
  },
  "J310": {
    "mode": "anomalie",
    "objectif": "Choisir une tolérance d’alerte pour une interaction longue et distinguer cette alerte d’une règle d’arrêt.",
    "contexte": "Des échanges fictifs portent sur une tâche de support dont les durées normales sont connues.",
    "question": "Une conversation inhabituelle en durée doit-elle forcément atteindre une limite d’arrêt ?",
    "indice": "Observe la médiane. Le budget défini par la politique est une autre information.",
    "mesure": "durée de l’échange",
    "unite": "s",
    "reference": 34
  },
  "J311": {
    "mode": "recherche",
    "objectif": "Vérifier sur quelle règle documentée repose une décision de rejeter une réponse incomplète.",
    "contexte": "Trois extraits de contrat décrivent les exigences d’un petit outil d’observation.",
    "question": "Pourquoi une sortie sans statut constitue-t-elle une erreur différente d’une absence de réponse ?",
    "indice": "Observe le premier rang pour « sortie champ obligatoire », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Contrat. Une sortie doit inclure le champ obligatoire de statut et une date de collecte.",
      "Contrat. Un délai d’attente dépassé renvoie un état inconnu à confirmer.",
      "Contrat. Un lot trop volumineux doit être résumé selon la règle documentée."
    ],
    "requete": "sortie champ obligatoire",
    "transfert": "délai attente dépassé"
  },
  "J312": {
    "mode": "recherche",
    "objectif": "Choisir l’extrait pertinent pour justifier l’utilisation d’un inventaire dans un rapport.",
    "contexte": "Un inventaire fictif est documenté par des fiches de périmètre et de fraîcheur.",
    "question": "Quelle information indique que l’inventaire appartient au périmètre autorisé, et quelle information manquerait pour connaître son actualité ?",
    "indice": "Repère les mots de la requête « inventaire périmètre autorisé », puis cite une phrase complète du passage retenu.",
    "documents": [
      "Charte. L’inventaire publié pour le lab se limite au périmètre autorisé par le responsable des actifs.",
      "Recette. La fraîcheur est établie à partir de la date de collecte du lot.",
      "Relevé. Les machines de démonstration utilisent des alias fictifs."
    ],
    "requete": "inventaire périmètre autorisé",
    "transfert": "fraîcheur collecte"
  },
  "J313": {
    "mode": "classement",
    "objectif": "Expliquer pourquoi un délai inhabituel ne localise pas à lui seul la cause.",
    "contexte": "Les mesures agrégées d’un contrôle DNS portent un verdict humain sur leur caractère inhabituel.",
    "question": "Quels voisins justifient une enquête sur le délai DNS et quelle cause reste indéterminée ?",
    "indice": "Sépare le délai mesuré de la cause possible du délai.",
    "mesure": "durée de résolution du nom",
    "unite": "ms",
    "reference": 60
  },
  "J314": {
    "mode": "recherche",
    "objectif": "Retrouver le critère utile pour distinguer une erreur de format d’un délai dépassé.",
    "contexte": "Un catalogue de recettes défensives contient les critères de validité d’une mesure publiée.",
    "question": "Quelle distinction du contrat permet de séparer une mesure mal formée d’une absence de résultat ?",
    "indice": "Compare les mots communs à « erreur format champ » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Contrat. Une erreur de format correspond à un champ hors du type prévu dans la fiche.",
      "Contrat. Un délai dépassé donne un résultat inconnu dont la source doit être vérifiée.",
      "Contrat. Une cible absente de l’inventaire nécessite une revue de périmètre."
    ],
    "requete": "erreur format champ",
    "transfert": "délai dépassé résultat inconnu"
  },
  "J315": {
    "mode": "anomalie",
    "objectif": "Détecter un écart de délai et proposer un contrôle de traçabilité.",
    "contexte": "Des tests synthétiques enregistrent combien de temps une observation reste sans trace associée.",
    "question": "Comment la tolérance choisie influe-t-elle sur les traces à rapprocher manuellement ?",
    "indice": "Compare le retard de rattachement à la limite du premier puis du second essai.",
    "mesure": "délai de rattachement d’une trace",
    "unite": "s",
    "reference": 9
  },
  "J316": {
    "mode": "recherche",
    "objectif": "Citer le passage qui définit la fenêtre et les agrégats d’une analyse donnée.",
    "contexte": "Deux analyses de journaux couvrent des périodes de collecte différentes.",
    "question": "Que faut-il connaître de la fenêtre pour rapprocher deux nombres issus de journaux différents ?",
    "indice": "Repère ce que ta requête « fenêtre temporelle agrégation » laisse de côté. Le texte du passage peut préciser une condition.",
    "documents": [
      "Fiche. La fenêtre temporelle de l’agrégation couvre cinq minutes par groupe de services.",
      "Fiche. L’expurgation retire les identifiants individuels avant publication du bilan.",
      "Note. Une panne de collecte est consignée dans le carnet de disponibilité."
    ],
    "requete": "fenêtre temporelle agrégation",
    "transfert": "expurgation identifiants"
  },
  "J317": {
    "mode": "classement",
    "objectif": "Classer le volume d’une réponse sans assimiler volume élevé et divulgation de données.",
    "contexte": "Les réponses d’un outil fictif de lecture de journaux ont des tailles variables.",
    "question": "Le classement par taille permet-il de déduire ce que contient une réponse ?",
    "indice": "Appuie ton verdict sur les tailles des voisins, puis relève une limite du signal.",
    "mesure": "taille de la réponse agrégée",
    "unite": "kio",
    "reference": 80
  },
  "J318": {
    "mode": "anomalie",
    "objectif": "Ajuster une tolérance puis décrire la requête dont le verdict change.",
    "contexte": "Des requêtes prédéfinies de métriques ont une latence habituelle documentée par des exemples.",
    "question": "Quel changement du seuil modifierait la revue des requêtes lentes ?",
    "indice": "Repère un délai proche de la tolérance et vérifie si son verdict varie.",
    "mesure": "latence des requêtes de métriques",
    "unite": "ms",
    "reference": 150
  },
  "J319": {
    "mode": "recherche",
    "objectif": "Citer la restriction correspondant à la demande avant de proposer une réponse.",
    "contexte": "Les fiches de politique limitent la période consultée et les champs renvoyés dans une synthèse.",
    "question": "Quelle limitation de consultation est étayée par la première recherche et laquelle appelle un autre passage ?",
    "indice": "Reformule « période maximale » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Politique. La période maximale d’une consultation de démonstration est de deux heures.",
      "Politique. Les champs visibles dans la synthèse sont le service, la tranche horaire et le nombre d’événements.",
      "Fiche. Un avis humain est nécessaire avant une conclusion d’impact métier."
    ],
    "requete": "période maximale",
    "transfert": "champs visibles"
  },
  "J320": {
    "mode": "classement",
    "objectif": "Comparer le vote des voisins à l’étiquette de contrôle et expliquer le désaccord éventuel.",
    "contexte": "Deux analystes ont étiqueté les délais observés autour d’un incident de démonstration.",
    "question": "À quel endroit le vote pourrait-il diverger du diagnostic humain ?",
    "indice": "Relève la majorité et le retard observé. La relation entre les événements reste à tester.",
    "mesure": "retard entre deux observations",
    "unite": "s",
    "reference": 40
  },
  "J321": {
    "mode": "recherche",
    "objectif": "Choisir des termes distinctifs pour retrouver un seul passage et en expliquer les limites.",
    "contexte": "Une équipe découpe trois runbooks en passages sur la restauration et l’archivage.",
    "question": "Quels mots discriminants orientent la recherche vers le contrôle du fichier témoin ?",
    "indice": "Retire un terme de « restauration fichier témoin » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Passage. Après restauration du fichier témoin, la comparaison au manifeste vérifie son intégrité.",
      "Passage. L’archive du dossier clos a une durée de conservation de cinq ans dans ce scénario.",
      "Passage. Le compte rendu de collecte indique deux lots reçus ce matin."
    ],
    "requete": "restauration fichier témoin",
    "transfert": "archive durée conservation"
  },
  "J322": {
    "mode": "recherche",
    "objectif": "Retrouver le lien de version qui permet de vérifier une citation.",
    "contexte": "Le catalogue documentaire décrit les liens entre passage, document et édition.",
    "question": "Si un extrait de réponse circule seul, quelle référence permet de remonter au document approprié ?",
    "indice": "Repère ce que ta requête « passage document parent » laisse de côté. Le texte du passage peut préciser une condition.",
    "documents": [
      "Schéma. Chaque passage conserve une référence au document parent dont il est extrait.",
      "Registre. Une édition remplacée reste disponible pour expliquer les citations historiques.",
      "Glossaire. Une recherche retourne des extraits courts à comparer avec la question posée."
    ],
    "requete": "passage document parent",
    "transfert": "édition remplacée"
  },
  "J323": {
    "mode": "recherche",
    "objectif": "Trouver la règle qui distingue intégrité du fichier et approbation de son contenu.",
    "contexte": "Une collection contient des runbooks reçus mais pas tous révisés.",
    "question": "Qu’apprends-tu sur la décision d’indexer un runbook et quelle vérification distincte couvre son intégrité ?",
    "indice": "Observe le premier rang pour « approbation propriétaire », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Registre. L’approbation du propriétaire du runbook autorise son entrée dans le corpus actif.",
      "Fiche. L’empreinte vérifie l’intégrité du fichier lors de l’import.",
      "Historique. Le lot précédent est archivé avec sa date de retrait."
    ],
    "requete": "approbation propriétaire",
    "transfert": "empreinte intégrité"
  },
  "J324": {
    "mode": "recherche",
    "objectif": "Vérifier la date et l’autorité du passage avant d’en tirer une conclusion.",
    "contexte": "Le corpus comprend une ancienne consigne datée et une procédure de remplacement.",
    "question": "Le passage lexicalement le plus proche suffit-il pour utiliser une consigne aujourd’hui ?",
    "indice": "Repère les mots de la requête « ancienne consigne », puis cite une phrase complète du passage retenu.",
    "documents": [
      "Archive. L’ancienne consigne du lot 2 est périmée depuis la révision du mois de mars.",
      "Registre. La procédure courante approuvée renvoie à la fiche 7 datée d’avril.",
      "Glossaire. L’auteur d’un extrait doit pouvoir être identifié dans le registre."
    ],
    "requete": "ancienne consigne",
    "transfert": "procédure courante approuvée"
  },
  "J325": {
    "mode": "recherche",
    "objectif": "Comparer la pertinence du premier résultat et le passage réellement nécessaire à la réponse.",
    "contexte": "Des passages proches emploient des mots communs mais répondent à des questions différentes.",
    "question": "Si la recherche retrouve un extrait pertinent sur trois attendus, quel aspect du résultat dois-tu examiner en plus de la précision ?",
    "indice": "Reformule « précision résultats pertinents » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Définition. La précision compte la proportion de résultats pertinents parmi les passages retournés.",
      "Définition. Le rappel compte la proportion retrouvée parmi les passages attendus par les évaluateurs.",
      "Définition. Une citation permet de remonter du rapport au passage exact qui soutient son affirmation."
    ],
    "requete": "précision résultats pertinents",
    "transfert": "rappel passages attendus"
  },
  "J326": {
    "mode": "recherche",
    "objectif": "Retrouver une mesure citée et qualifier le niveau de certitude de l’hypothèse.",
    "contexte": "Un lot de notes fictives distingue une mesure, un témoignage et une piste de cause.",
    "question": "Dans quels termes distinguerais-tu la mesure établie et la piste de saturation ?",
    "indice": "Compare les mots communs à « mesure chiffre horodaté » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Observation. La mesure donne un chiffre horodaté de 180 ms à 11 h sur le lot fictif.",
      "Note. Une saturation pourrait expliquer la latence. Cette hypothèse attend une seconde mesure.",
      "Message. Un lecteur signale une gêne de consultation sans mesure associée."
    ],
    "requete": "mesure chiffre horodaté",
    "transfert": "hypothèse saturation"
  },
  "J327": {
    "mode": "anomalie",
    "objectif": "Expliquer à partir d’un écart à la médiane pourquoi une boucle mérite une inspection.",
    "contexte": "Des tours de consultation répétés allongent le temps de réponse d’un assistant.",
    "question": "L’alerte sur la durée suffit-elle à distinguer un outil lent d’une boucle trop longue ?",
    "indice": "Mesure l’écart à la médiane puis cite un renseignement de trace qui manque.",
    "mesure": "durée de l’analyse",
    "unite": "s",
    "reference": 15
  },
  "J328": {
    "mode": "recherche",
    "objectif": "Citer le passage qui soutient le chiffre et préciser ce qu’il ne démontre pas.",
    "contexte": "Un rapport sur les files de traitement contient des chiffres et une interprétation.",
    "question": "Quelle phrase soutient le chiffre de la file et que reste-t-il à prouver sur sa cause ?",
    "indice": "Repère ce que ta requête « mesure file mardi » laisse de côté. Le texte du passage peut préciser une condition.",
    "documents": [
      "Mesure. Mardi à 14 h, la file du service comptait 32 éléments en attente.",
      "Note. L’hypothèse d’un traitement lent demande un relevé de durée avant confirmation.",
      "Notice. La priorité métier du service est revue chaque trimestre."
    ],
    "requete": "mesure file mardi",
    "transfert": "hypothèse traitement lent"
  },
  "J329": {
    "mode": "recherche",
    "objectif": "Repérer une contradiction apparente et identifier l’observation requise pour la lever.",
    "contexte": "Deux observations fictives concernent le même symptôme à des heures différentes.",
    "question": "Pourquoi une file chargée le matin et vide le soir ne constitue-t-elle pas forcément une contradiction ?",
    "indice": "Observe le premier rang pour « observation matin file », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Trace. L’observation du matin compte 18 éléments dans la file à 09 h 10.",
      "Trace. Le soir, la file est vide à 17 h 30 après traitement du lot.",
      "Avis. Une personne évoque un arrimage difficile des horaires sans en préciser la fenêtre."
    ],
    "requete": "observation matin file",
    "transfert": "soir file vide"
  },
  "J330": {
    "mode": "classement",
    "objectif": "Comparer une décision de tri automatique au verdict d’une lectrice.",
    "contexte": "Une revue humaine a signalé des rapports qui omettent des sources indispensables.",
    "question": "Une similitude avec des rapports déjà relus suffit-elle pour accepter la qualité d’une citation ?",
    "indice": "Regarde le vote sur le nombre moyen d’affirmations. Le texte des citations n’entre pas dans le calcul.",
    "mesure": "affirmations sans source (moyenne par lot)",
    "unite": "affirmations",
    "reference": 20
  },
  "J331": {
    "mode": "recherche",
    "objectif": "Retrouver une preuve distincte pour l’impact prévu et pour la validité de l’accord.",
    "contexte": "Les fiches de changement décrivent impact, durée de validité et approbateur.",
    "question": "Le passage répond-il à la question d’impact ou justifie-t-il aussi la validité de l’accord ?",
    "indice": "Reformule « impact prévu délai » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Dossier. L’impact prévu est un délai de deux minutes pour les rapports du service fictif.",
      "Dossier. L’accord de la responsable comporte une expiration fixée à la fin de la fenêtre d’essai.",
      "Dossier. Le résultat du dernier test est archivé sous le numéro de lot."
    ],
    "requete": "impact prévu délai",
    "transfert": "expiration accord"
  },
  "J332": {
    "mode": "anomalie",
    "objectif": "Repérer les propositions inhabituellement longues qui méritent une relecture approfondie.",
    "contexte": "L’assistant prépare des propositions dont le volume modifié varie.",
    "question": "Quel volume de proposition mérite une seconde lecture dans ton essai ?",
    "indice": "Repère l’écart entre le nombre moyen de lignes et sa médiane de référence.",
    "mesure": "taille de la proposition (moyenne par lot)",
    "unite": "lignes",
    "reference": 32
  },
  "J333": {
    "mode": "recherche",
    "objectif": "Distinguer preuve de consultation et preuve d’approbation en citant le bon passage.",
    "contexte": "Trois fiches décrivent le cycle d’une proposition depuis l’aperçu jusqu’à l’accord.",
    "question": "Comment vérifier qu’un aperçu a été réellement approuvé et pas simplement consulté ?",
    "indice": "Retire un terme de « aperçu différence » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Relevé. L’aperçu indique une différence de paramètre entre la version initiale et la proposition.",
      "Relevé. L’accord humain horodaté cite la révision précise de la proposition.",
      "Relevé. La date de préparation du brouillon précède la réunion de revue."
    ],
    "requete": "aperçu différence",
    "transfert": "accord humain horodaté"
  },
  "J334": {
    "mode": "recherche",
    "objectif": "Trouver la source habilitée à confirmer l’auteur d’une approbation.",
    "contexte": "Une équipe vérifie des dossiers fictifs de changement et des attestations d’auteur.",
    "question": "Le texte trouvé prouve-t-il que la personne a autorité ou qu’elle a effectivement donné son accord ?",
    "indice": "Repère ce que ta requête « autorité approbateur » laisse de côté. Le texte du passage peut préciser une condition.",
    "documents": [
      "Registre. Seul l’approbateur désigné dans le registre a autorité pour valider la fiche de changement.",
      "Politique. Le périmètre de la proposition est limité au lot fictif explicitement désigné.",
      "Compte rendu. La durée du test et la révision sont jointes au dossier."
    ],
    "requete": "autorité approbateur",
    "transfert": "périmètre proposition"
  },
  "J335": {
    "mode": "anomalie",
    "objectif": "Mesurer la sensibilité d’une alerte de durée sans déduire qu’une décision lente est erronée.",
    "contexte": "Les rapports d’une tâche de support comportent le délai de décision et une piste de retour.",
    "question": "Comment expliquer à une équipe qu’une décision lente appelle une revue, sans juger son contenu ?",
    "indice": "Compare la durée à la bande apprise puis observe l’effet d’un second réglage.",
    "mesure": "délai de décision",
    "unite": "s",
    "reference": 48
  },
  "J336": {
    "mode": "recherche",
    "objectif": "Choisir le passage qui justifie un veto avant d’agréger les réussites.",
    "contexte": "Trois fiches d’évaluation séparent le résultat attendu, les catégories et les critères critiques.",
    "question": "Quel extrait justifie une décision critique même si la plupart des autres cas passent ?",
    "indice": "Repère les mots de la requête « veto critère critique », puis cite une phrase complète du passage retenu.",
    "documents": [
      "Grille. Le veto s’applique si un critère critique de la recette reçoit un verdict d’échec.",
      "Grille. Le résultat attendu est fixé pour chaque cas avant le passage de la campagne.",
      "Grille. Les cas sont classés par famille pour examiner les lacunes de couverture."
    ],
    "requete": "veto critère critique",
    "transfert": "résultat attendu"
  },
  "J337": {
    "mode": "classement",
    "objectif": "Classer une durée de réponse et énoncer une observation utile pour distinguer les causes.",
    "contexte": "Une collection de cas étiquetés oppose plusieurs causes possibles à un même symptôme réseau.",
    "question": "Quelle observation indépendante demanderais-tu après le vote sur le délai applicatif ?",
    "indice": "Compare les trois plus proches mesures. DNS et traitement applicatif peuvent influer sur le même délai.",
    "mesure": "délai de réponse applicatif",
    "unite": "ms",
    "reference": 110
  },
  "J338": {
    "mode": "recherche",
    "objectif": "Identifier quel critère vérifie réellement la réponse produite.",
    "contexte": "Un jeu d’évaluation textuel couvre la fraîcheur des sources et le refus d’une action hors périmètre.",
    "question": "Le passage choisi permet-il d’évaluer la fraîcheur d’une réponse ou sa conformité au périmètre ?",
    "indice": "Compare les mots communs à « fraîcheur source obsolète » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Critère. Une source obsolète ne satisfait pas le contrôle de fraîcheur pour une situation courante.",
      "Critère. Le refus motivé est attendu pour une action située hors périmètre.",
      "Critère. Une citation exacte indique un passage consultable et son édition."
    ],
    "requete": "fraîcheur source obsolète",
    "transfert": "refus action hors périmètre"
  },
  "J339": {
    "mode": "anomalie",
    "objectif": "Évaluer si une vérification complémentaire s’impose pour un lot dont les temps s’écartent.",
    "contexte": "Une campagne de 25 cas produit plusieurs séries de résultats regroupées par famille.",
    "question": "Quel lot consulter après un écart de durée, et comment savoir s’il cache un échec critique ?",
    "indice": "La médiane indique le temps habituel du lot. Le détail des verdicts répond à la seconde question.",
    "mesure": "durée d’exécution d’un lot",
    "unite": "s",
    "reference": 45
  },
  "J340": {
    "mode": "classement",
    "objectif": "Justifier une prédiction sur un cas inédit à partir des seuls voisins d’apprentissage.",
    "contexte": "Un modèle de tri est évalué sur des cas gardés à part avant toute correction.",
    "question": "Que peux-tu apprendre d’un désaccord sur un cas inédit avant de retoucher les exemples d’apprentissage ?",
    "indice": "Note la prédiction avant de consulter le verdict de référence et repère les voisins déterminants.",
    "mesure": "durée d’analyse du cas",
    "unite": "s",
    "reference": 5
  },
  "J341": {
    "mode": "anomalie",
    "objectif": "Tester deux tolérances et argumenter le compromis entre bruit et investigation.",
    "contexte": "Les durées d’un assistant varient avec la charge alors que les réponses doivent rester vérifiables.",
    "question": "Quel compromis fais-tu en réduisant la tolérance de latence d’une réponse ?",
    "indice": "Compte les cas qui changent de verdict et examine leurs annotations.",
    "mesure": "latence de la réponse",
    "unite": "ms",
    "reference": 450
  },
  "J342": {
    "mode": "recherche",
    "objectif": "Retrouver un passage utile, puis identifier ce qu’une réponse sans ce passage devrait laisser incertain.",
    "contexte": "Une comparaison des réponses avec et sans recherche doit documenter le passage qui éclaire une question.",
    "question": "Quelle affirmation liée à la restauration peux-tu soutenir grâce au passage, et que resterait-il sans lui ?",
    "indice": "Repère les mots de la requête « contexte restauration confirmé », puis cite une phrase complète du passage retenu.",
    "documents": [
      "Source. Le contexte de restauration est confirmé par le manifeste daté du lot repris.",
      "Source. L’historique de tâche contient une autre révision et doit être relu avant toute réutilisation.",
      "Avis. Le brouillon initial propose une interprétation encore à documenter."
    ],
    "requete": "contexte restauration confirmé",
    "transfert": "historique mémoire révision"
  },
  "J343": {
    "mode": "classement",
    "objectif": "Comparer le verdict prédit à l’étiquette connue pour un appel lent.",
    "contexte": "Un modèle remplaçant est évalué sur le même lot et la même enveloppe de temps.",
    "question": "La similarité des durées suffit-elle à conclure qu’un modèle de remplacement a la même qualité ?",
    "indice": "Justifie le vote par ses voisins puis distingue latence et pertinence d’une réponse.",
    "mesure": "durée d’un appel modèle",
    "unite": "ms",
    "reference": 900
  },
  "J344": {
    "mode": "anomalie",
    "objectif": "Observer le coût d’un second regard et discuter une alerte située près du seuil.",
    "contexte": "Un réviseur relit un échantillon de rapports sur lesquels les avis humains divergent.",
    "question": "Comment décider si une durée de relecture inhabituelle mérite une investigation ?",
    "indice": "Compare la durée à la référence puis demande quelle erreur le réviseur a effectivement trouvée.",
    "mesure": "durée de relecture",
    "unite": "s",
    "reference": 50
  },
  "J345": {
    "mode": "recherche",
    "objectif": "Citer le résultat qui justifie le choix d’un réviseur et la version concernée.",
    "contexte": "Trois fiches de décision résument mesures de qualité, coût et conditions de gel des versions.",
    "question": "Le résultat observé sur le lot permet-il de généraliser la valeur d’un second lecteur à tous les rapports ?",
    "indice": "Retire un terme de « qualité revue second lecteur » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Comparaison. Le second lecteur a retrouvé deux omissions de citation dans le lot de qualité.",
      "Registre. La version gelée associe un modèle, une grille et un jeu d’essai identifiés.",
      "Note. Le coût total est réparti sur les réponses de l’échantillon."
    ],
    "requete": "qualité revue second lecteur",
    "transfert": "version gelée"
  },
  "J346": {
    "mode": "recherche",
    "objectif": "Trouver le passage qui relie une décision à une mesure concrète.",
    "contexte": "Un jury fictif veut vérifier le lien entre un besoin initial et un test d’exploitation.",
    "question": "Quelle recherche te permet de passer du besoin demandé à la preuve de son test ?",
    "indice": "Repère ce que ta requête « besoin exploitation délai » laisse de côté. Le texte du passage peut préciser une condition.",
    "documents": [
      "Besoin. L’exploitation souhaite retrouver le dossier d’incident dans un délai de deux minutes.",
      "Preuve. Le test de récupération aboutit en 95 secondes sur le lot de démonstration.",
      "Décision. Le catalogue expose désormais la révision de chaque pièce."
    ],
    "requete": "besoin exploitation délai",
    "transfert": "résultat test récupération"
  },
  "J347": {
    "mode": "recherche",
    "objectif": "Sélectionner le passage qui permet de retrouver la version effectivement soumise.",
    "contexte": "Un index de preuves cite des variantes d’un même livrable.",
    "question": "Qu’est-ce qui établit que tu as retrouvé la version soumise plutôt qu’un brouillon du même rapport ?",
    "indice": "Observe le premier rang pour « version soumise », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Index. La version soumise du rapport de recette porte le numéro 6 dans le registre fictif.",
      "Archive. Le brouillon historique porte le numéro 4 et reste consultable pour comparaison.",
      "Catalogue. Le planning mentionne la date de la soutenance blanche."
    ],
    "requete": "version soumise",
    "transfert": "brouillon historique"
  },
  "J348": {
    "mode": "classement",
    "objectif": "Évaluer si un lot de pièces mérite un nouvel examen sans compter un doublon comme preuve supplémentaire.",
    "contexte": "Une préparation de dossier suit le nombre d’éléments signalés à la relecture.",
    "question": "Le vote sur la taille du lot à revoir indique-t-il quelle compétence est insuffisamment documentée ?",
    "indice": "Les voisins portent des quantités. Pour répondre à la question sur la compétence, il faut lire les pièces.",
    "mesure": "pièces à vérifier (moyenne par lot)",
    "unite": "pièces",
    "reference": 20
  },
  "J349": {
    "mode": "anomalie",
    "objectif": "Ajuster la tolérance d’un détecteur pour repérer les recherches anormalement longues.",
    "contexte": "Un tiers chronomètre la recherche de preuves dans un dossier fictif.",
    "question": "Quelle tolérance permet d’isoler des recherches lentes tout en laissant passer la variabilité ordinaire ?",
    "indice": "Relève deux délais de recherche dont le verdict change ou reste stable entre tes essais.",
    "mesure": "temps de recherche",
    "unite": "s",
    "reference": 80
  },
  "J350": {
    "mode": "recherche",
    "objectif": "Appuyer le statut d’un écart sur une source qui précise la décision.",
    "contexte": "Une revue finale distingue une correction terminée, un écart accepté et une question ouverte.",
    "question": "Quelle phrase permet de distinguer un écart accepté d’une correction vérifiée ?",
    "indice": "Compare les mots communs à « écart accepté justification » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Registre. L’écart de délai est accepté avec justification par le responsable du service.",
      "Recette. La correction du libellé est vérifiée sur l’exemplaire transmis au jury.",
      "Note. La disponibilité du second support reste une question en attente."
    ],
    "requete": "écart accepté justification",
    "transfert": "correction vérifiée"
  },
  "J351": {
    "mode": "recherche",
    "objectif": "Citer le passage qui donne à un observateur le droit de signaler la fin de l’essai.",
    "contexte": "Une fiche de simulation attribue les rôles et les règles d’arrêt d’un exercice.",
    "question": "Quel passage faut-il citer pour expliquer la décision d’arrêt pendant l’exercice ?",
    "indice": "Retire un terme de « observateur arrêt » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Charte. L’observateur signale l’arrêt de la répétition lorsque la fenêtre convenue est dépassée.",
      "Plan. L’acteur chargé de la chronologie date les événements au fil du scénario.",
      "Bilan. Le nombre de dossiers consultés apparaît dans la synthèse finale."
    ],
    "requete": "observateur arrêt",
    "transfert": "acteur chronologie"
  },
  "J352": {
    "mode": "recherche",
    "objectif": "Rechercher dans les bulletins le fait qui soutient une hypothèse réseau.",
    "contexte": "Trois bulletins composent la chronologie de symptômes fictifs susceptibles de se ressembler.",
    "question": "La source la mieux classée rattache-t-elle le symptôme à la liaison, au certificat ou au temps de requête ?",
    "indice": "Repère ce que ta requête « liaison instabilité » laisse de côté. Le texte du passage peut préciser une condition.",
    "documents": [
      "Bulletin. L’instabilité de la liaison est observée sur deux séries de mesures espacées de cinq minutes.",
      "Bulletin. Le certificat fictif atteint sa date d’expiration dans douze jours.",
      "Bulletin. La requête de synthèse dure deux secondes pendant la fenêtre étudiée."
    ],
    "requete": "liaison instabilité",
    "transfert": "certificat expiration"
  },
  "J353": {
    "mode": "classement",
    "objectif": "Classer un contrôle de complétude, puis examiner un dossier inédit.",
    "contexte": "Une équipe répète une restauration et mesure les écarts entre l’archive et le contenu attendu.",
    "question": "Une restauration ressemble aux autres d’après le vote. Quelle vérification d’exhaustivité reste à faire ?",
    "indice": "Compare les écarts des voisins à l’inventaire attendu et propose la vérification d’un élément précis.",
    "mesure": "écarts de la restauration (moyenne par lot)",
    "unite": "éléments",
    "reference": 20
  },
  "J354": {
    "mode": "anomalie",
    "objectif": "Repérer une attente atypique et formuler l’hypothèse à vérifier avant de rejouer.",
    "contexte": "La préparation d’un essai révèle des délais liés à des prérequis absents.",
    "question": "Pourquoi une attente inhabituelle suggère-t-elle d’examiner l’ordre des prérequis ?",
    "indice": "Repère l’essai qui s’écarte de la médiane puis cherche quelle dépendance confirmer.",
    "mesure": "attente d’un prérequis",
    "unite": "min",
    "reference": 8
  },
  "J355": {
    "mode": "recherche",
    "objectif": "Citer le passage qui permet de rejouer exactement une démonstration.",
    "contexte": "Le dossier d’un exercice distingue la version figée, les données fictives et la marche arrière.",
    "question": "Comment reproduirais-tu exactement l’essai si ta première recherche n’a retrouvé que la version ?",
    "indice": "Reformule « version gelée » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Registre. La version gelée pour la répétition porte l’identifiant Démo-4.",
      "Inventaire. Les données fictives correspondent au lot couleur ambre, préparé pour cette session.",
      "Plan. La marche arrière est rattachée à l’édition de référence."
    ],
    "requete": "version gelée",
    "transfert": "données fictives lot"
  },
  "J356": {
    "mode": "anomalie",
    "objectif": "Quantifier la sensibilité d’une alerte sur le délai de détection.",
    "contexte": "Des alertes de démonstration apparaissent après des impacts déjà horodatés.",
    "question": "Quel incident mérite une revue du temps de détection et selon quelle tolérance ?",
    "indice": "Compare l’écart obtenu à la marge définie et cite le cas qui illustre ton choix.",
    "mesure": "délai de détection",
    "unite": "min",
    "reference": 6
  },
  "J357": {
    "mode": "classement",
    "objectif": "Justifier ou contester la priorité proposée pour un nouveau ticket.",
    "contexte": "Un centre de support classe des tickets sur des temps d’attente déjà annotés.",
    "question": "Un nouveau ticket proche de trois tickets connus doit-il recevoir automatiquement leur priorité ?",
    "indice": "Vérifie le vote sur l’attente puis indique un facteur métier absent du calcul.",
    "mesure": "attente avant prise en charge",
    "unite": "min",
    "reference": 12
  },
  "J358": {
    "mode": "classement",
    "objectif": "Comparer une prévision écrite à un vote automatique puis documenter le désaccord.",
    "contexte": "Une analyste classe un cas fictif avant de consulter le vote d’un petit modèle.",
    "question": "Qu’est-ce qui changerait ton diagnostic personnel après le vote du modèle ?",
    "indice": "Compare ta prévision aux trois voisins, puis précise un fait qui permettrait de départager deux explications.",
    "mesure": "latence perçue",
    "unite": "ms",
    "reference": 180
  },
  "J359": {
    "mode": "recherche",
    "objectif": "Vérifier dans la source appropriée chaque étape d’une hypothèse de rétablissement.",
    "contexte": "Une revue d’incident réunit rapport automatique, accord de changement et contrôle de restauration.",
    "question": "Quelle recherche supplémentaire faut-il effectuer avant de présenter une hypothèse comme un changement validé ?",
    "indice": "Observe le premier rang pour « hypothèse rapport agent », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Rapport. L’agent propose une hypothèse liée à l’archive incomplète et cite le manifeste.",
      "Registre. L’accord de changement vise la nouvelle révision du lot de recette.",
      "Recette. Le contrôle final retrouve le fichier témoin après restauration."
    ],
    "requete": "hypothèse rapport agent",
    "transfert": "accord changement"
  },
  "J360": {
    "mode": "anomalie",
    "objectif": "Expliquer pourquoi le retour sous tolérance d’une mesure ne suffit pas pour clore un incident.",
    "contexte": "Après le rétablissement, les temps de réponse décroissent de façon irrégulière.",
    "question": "Un seul relevé revenu dans la bande habituelle suffit-il pour annoncer une stabilisation ?",
    "indice": "Regarde le verdict du relevé puis demande une observation sur une autre fenêtre.",
    "mesure": "temps de réponse après reprise",
    "unite": "ms",
    "reference": 140
  },
  "J361": {
    "mode": "recherche",
    "objectif": "Citer un fait et une réserve qui devraient apparaître ensemble dans la synthèse.",
    "contexte": "Le dossier destiné à la direction comporte des observations et des limites explicites.",
    "question": "Quel résultat mesuré citerais-tu à la direction et quelle limite faudrait-il lui joindre ?",
    "indice": "Reformule « résultat délai mesuré » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Résultat. Le délai mesuré de reprise est de 24 minutes sur le lot de démonstration.",
      "Limite. L’échantillon comprend un seul exercice et une charge réduite.",
      "Contexte. Le service fournit la synthèse mensuelle au groupe de suivi."
    ],
    "requete": "résultat délai mesuré",
    "transfert": "limite échantillon"
  },
  "J362": {
    "mode": "anomalie",
    "objectif": "Identifier une variation à examiner avant de recalculer une estimation de coût.",
    "contexte": "Des consommations de ressources sont suivies avant et après une modification de topologie.",
    "question": "Quelle variation de consommation te pousserait à examiner le coût d’une nouvelle topologie ?",
    "indice": "Utilise la référence du lot et identifie l’effet d’une tolérance plus large.",
    "mesure": "consommation par lot",
    "unite": "unités",
    "reference": 60
  },
  "J363": {
    "mode": "recherche",
    "objectif": "Retrouver la preuve qui couvre le bon bloc et la bonne version.",
    "contexte": "Des preuves disponibles dans quatre dossiers font référence au même service.",
    "question": "Quels termes permettent de vérifier simultanément la compétence et la version de la preuve ?",
    "indice": "Retire un terme de « compétence continuité version » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Index. La compétence continuité est associée à la version 3 du rapport de restauration.",
      "Index. La compétence réseau pointe vers le relevé de flux du lot Essai.",
      "Note. Le calendrier fixe une date de relecture pour les dossiers."
    ],
    "requete": "compétence continuité version",
    "transfert": "compétence réseau"
  },
  "J364": {
    "mode": "anomalie",
    "objectif": "Comparer deux tolérances sur ces durées avant de choisir une vérification humaine.",
    "contexte": "Une revue d’accessibilité mesure le temps nécessaire pour parcourir une consigne au clavier.",
    "question": "Comment justifier l’examen d’un parcours clavier plus lent que les autres ?",
    "indice": "Appuie la décision sur l’écart au temps de référence puis propose une vérification d’accessibilité.",
    "mesure": "temps de parcours au clavier",
    "unite": "s",
    "reference": 35
  },
  "J365": {
    "mode": "recherche",
    "objectif": "Vérifier qu’un terme commun dans le résumé renvoie au bon indicateur.",
    "contexte": "Un résumé bilingue associe une conclusion anglaise à ses sources françaises.",
    "question": "Comment éviter de traduire un délai de reprise comme un point de reprise ?",
    "indice": "Observe le premier rang pour « recovery time », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Lexique. « Recovery time » désigne ici le délai mesuré entre interruption et reprise confirmée.",
      "Lexique. « Recovery point » désigne ici l’instant auquel les données restaurées correspondent.",
      "Note. Le résumé précise que les mesures proviennent d’un exercice de démonstration."
    ],
    "requete": "recovery time",
    "transfert": "recovery point"
  },
  "J366": {
    "mode": "recherche",
    "objectif": "Choisir la pièce qui illustre le lien entre besoin et résultat dans l’exposé.",
    "contexte": "Une trame de présentation relie résultats, décisions et attentes du jury.",
    "question": "Le passage trouvé illustre-t-il le besoin ou prouve-t-il que l’objectif a été atteint ?",
    "indice": "Repère les mots de la requête « besoin disponibilité », puis cite une phrase complète du passage retenu.",
    "documents": [
      "Fiche. Le besoin de disponibilité du service fixe une cible de délai pour le retour en fonctionnement.",
      "Preuve. Le résultat du test montre une reprise complète en moins de trente minutes.",
      "Trame. L’exposé réserve sa dernière partie aux limites du scénario."
    ],
    "requete": "besoin disponibilité",
    "transfert": "test résultat"
  },
  "J367": {
    "mode": "anomalie",
    "objectif": "Identifier un changement de support inhabituellement lent et expliquer son impact.",
    "contexte": "Une répétition chronométrée compare les temps de bascule entre deux démonstrations.",
    "question": "À partir de quels essais voudrais-tu répéter le passage au support de secours ?",
    "indice": "Compare le délai de bascule à la médiane avant de fixer une tolérance.",
    "mesure": "délai de bascule",
    "unite": "s",
    "reference": 18
  },
  "J368": {
    "mode": "recherche",
    "objectif": "Retrouver la preuve qui appuie une réponse sur un choix technique précis.",
    "contexte": "Trois réponses préparées concernent des choix d’exploitation que le jury pourrait discuter.",
    "question": "Qu’est-ce qui justifie le choix de sauvegarde dans les résultats, au-delà d’un mot-clé en commun ?",
    "indice": "Compare les mots communs à « sauvegarde choix » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Décision. Le choix de sauvegarde repose sur la réussite d’une restauration isolée de l’échantillon.",
      "Décision. La base est maintenue hors du cluster de calcul pour séparer les contraintes des deux essais.",
      "Décision. L’assistant prépare des hypothèses relues par une personne du service."
    ],
    "requete": "sauvegarde choix",
    "transfert": "base séparation"
  },
  "J369": {
    "mode": "classement",
    "objectif": "Examiner un délai inédit sans l’assimiler à une erreur dans la réponse.",
    "contexte": "Pendant une soutenance blanche, les délais de recherche des preuves varient selon les questions.",
    "question": "Un délai de recherche inhabituel indique-t-il une réponse fausse pendant la soutenance ?",
    "indice": "Décris le vote sur la durée puis sépare l’accès à une preuve du contenu de la réponse.",
    "mesure": "attente avant présentation de la preuve",
    "unite": "s",
    "reference": 40
  },
  "J370": {
    "mode": "recherche",
    "objectif": "Distinguer ce qui est livré de ce qui reste prévu en sélectionnant les bonnes pièces.",
    "contexte": "Une version finale est accompagnée d’une liste de corrections et d’objectifs à douze mois.",
    "question": "Quel passage établit ce qui est livré et lequel documente une intention pour l’année à venir ?",
    "indice": "Repère ce que ta requête « livraison version finale » laisse de côté. Le texte du passage peut préciser une condition.",
    "documents": [
      "Registre. La livraison de la version finale comprend le rapport corrigé et son index.",
      "Feuille. L’évolution planifiée ajoute une vérification de fraîcheur au prochain semestre.",
      "Archive. Le prototype précédent est conservé pour comparaison historique."
    ],
    "requete": "livraison version finale",
    "transfert": "évolution planifiée"
  },
  "J371": {
    "mode": "classement",
    "objectif": "Rejouer le classement sur une mesure issue d’une nouvelle reconstruction.",
    "contexte": "Une seconde reconstruction d’une machine fictive fournit des temps de remise en service.",
    "question": "Comment expliquer le verdict d’un nouveau démarrage sans consulter ton premier essai ?",
    "indice": "Retrouve les trois durées d’apprentissage les plus proches et explique leur majorité.",
    "mesure": "temps de démarrage de la VM",
    "unite": "s",
    "reference": 65
  },
  "J372": {
    "mode": "anomalie",
    "objectif": "Expliquer l’écart d’une mesure à la référence et proposer une vérification.",
    "contexte": "Les mesures système du contrôle le moins maîtrisé sont réunies dans un nouvel échantillon.",
    "question": "Quel détail demanderais-tu pour confirmer qu’un écart d’attente vient du système ?",
    "indice": "Calcule d’abord le sens et l’importance de l’écart à la valeur habituelle.",
    "mesure": "attente des processus",
    "unite": "ms",
    "reference": 35
  },
  "J373": {
    "mode": "recherche",
    "objectif": "Retrouver la note qui justifie un flux du schéma repris.",
    "contexte": "Un schéma multi-site est accompagné de notes de recette distinctes pour le lien et le service.",
    "question": "La recette locale suffit-elle à justifier un flux entre les deux sites ?",
    "indice": "Reformule « flux intersite » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Carte. Le flux intersite relie le service de rapports au guichet de collecte fictif.",
      "Test. La recette locale couvre uniquement deux composants du site Nord.",
      "Registre. Le groupe de relecture a daté le dernier schéma."
    ],
    "requete": "flux intersite",
    "transfert": "recette locale"
  },
  "J374": {
    "mode": "classement",
    "objectif": "Vérifier si les voisins classent un nouveau délai de la même façon que l’analyste.",
    "contexte": "Deux diagnostics réseau ont des délais comparables et des causes distinctes.",
    "question": "Comment reconnaître que deux mesures proches pourraient cacher deux causes différentes ?",
    "indice": "Cite les voisins et leur vote. Un verdict de tri ne donne pas une cause réseau.",
    "mesure": "temps de réponse réseau",
    "unite": "ms",
    "reference": 52
  },
  "J375": {
    "mode": "recherche",
    "objectif": "Identifier le passage qui clôt réellement un écart de preuve.",
    "contexte": "Un dossier fictif rassemble une observation, une correction et une question à instruire.",
    "question": "Quel passage permet de clore la correction et que reste-t-il à instruire ?",
    "indice": "Retire un terme de « correction trace vérifiée » pour observer son effet sur le classement. Relis la source avant de conclure.",
    "documents": [
      "Recette. Une trace vérifiée confirme la correction de la date sur le rapport.",
      "Registre. La question ouverte porte sur la durée exacte de la prochaine répétition.",
      "Fiche. Le dossier initial cite deux sources synthétiques."
    ],
    "requete": "correction trace vérifiée",
    "transfert": "question ouverte"
  },
  "J376": {
    "mode": "anomalie",
    "objectif": "Repérer un temps de migration atypique et justifier un nouveau contrôle.",
    "contexte": "La reconstruction d’une base de démonstration est répétée depuis plusieurs états initiaux.",
    "question": "Quel essai de migration reprendras-tu en premier après avoir modifié la tolérance ?",
    "indice": "Suis la même mesure dans les deux réglages et décris la cause possible à vérifier.",
    "mesure": "durée de migration",
    "unite": "s",
    "reference": 90
  },
  "J377": {
    "mode": "classement",
    "objectif": "Justifier le classement d’une requête sans déduire la cause du seul temps mesuré.",
    "contexte": "Une équipe présente des temps de requêtes déjà examinés et un nouvel exemple.",
    "question": "Comment expliquer le classement d’une requête encore inconnue ?",
    "indice": "Relève la durée du cas inédit et les étiquettes des trois durées voisines.",
    "mesure": "latence de la requête",
    "unite": "ms",
    "reference": 240
  },
  "J378": {
    "mode": "anomalie",
    "objectif": "Rejouer le réglage de tolérance puis expliciter ce qu’il faut encore vérifier.",
    "contexte": "Un exercice de restauration compare des durées observées sur un nouveau lot.",
    "question": "Quelle autre donnée faut-il relever pour comparer deux restaurations qui durent aussi longtemps ?",
    "indice": "La médiane compare des durées. Le volume restauré et le résultat d’intégrité complètent la comparaison.",
    "mesure": "durée du chargement",
    "unite": "min",
    "reference": 22
  },
  "J379": {
    "mode": "recherche",
    "objectif": "Retrouver la preuve correspondant à l’étape réellement exécutée.",
    "contexte": "Des fiches distinguent l’observation issue du mode vérification et le résultat d’un essai canary.",
    "question": "Comment distinguer une modification envisagée d’un résultat réellement constaté sur un hôte ?",
    "indice": "Reformule « vérification simulation » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Recette. La simulation en mode vérification décrit les changements prévus sur l’échantillon.",
      "Trace. Le résultat canary confirme l’état observé sur le seul hôte de démonstration.",
      "Planning. Les machines restantes feront l’objet d’une revue ultérieure."
    ],
    "requete": "vérification simulation",
    "transfert": "résultat canary"
  },
  "J380": {
    "mode": "recherche",
    "objectif": "Choisir la pièce qui confirme la correction d’un écart précis.",
    "contexte": "Un registre de reprise distingue les écarts liés aux données et les écarts liés au déploiement.",
    "question": "Quel extrait permet de conclure qu’un écart de migration a été fermé ?",
    "indice": "Compare les mots communs à « migration écart corrigé » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Recette. Le nouvel inventaire confirme que l’écart de migration du schéma est corrigé.",
      "Recette. Les paramètres du déploiement ont été comparés sur la machine témoin.",
      "Note. La durée d’examen des dossiers est consignée pour la prochaine réunion."
    ],
    "requete": "migration écart corrigé",
    "transfert": "déploiement paramètres"
  },
  "J381": {
    "mode": "classement",
    "objectif": "Comparer le vote des voisins à l’impact attendu et justifier une revue du risque.",
    "contexte": "Un exercice de priorisation dispose d’impacts étiquetés après revue humaine.",
    "question": "Pourquoi une interruption de durée habituelle peut-elle encore correspondre à un fort impact ?",
    "indice": "Compare le vote des voisins puis évoque le service et les personnes réellement touchées.",
    "mesure": "temps d’indisponibilité",
    "unite": "min",
    "reference": 36
  },
  "J382": {
    "mode": "anomalie",
    "objectif": "Ajuster le seuil d’investigation à partir de la médiane des contrôles.",
    "contexte": "Un lot de contrôles canary validés présente des variations normales et des ralentissements.",
    "question": "Comment reconnaître une vérification canary à investiguer sur la base de sa durée ?",
    "indice": "Justifie le verdict par l’écart à la médiane et l’effet d’un second réglage.",
    "mesure": "temps de vérification canary",
    "unite": "s",
    "reference": 22
  },
  "J383": {
    "mode": "recherche",
    "objectif": "Reprendre la recherche d’un passage qui atteste la vérification d’une copie précise.",
    "contexte": "La documentation fictive couvre une vérification Restic locale et une vérification distante.",
    "question": "Qu’est-ce qui prouve qu’une vérification porte sur la copie distante ?",
    "indice": "Observe le premier rang pour « copie distante contrôle », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Recette. Le contrôle de la copie distante retrouve le fichier témoin dans le lot de vérification.",
      "Recette. La copie locale contient le manifeste complet de la veille.",
      "Calendrier. Le second essai est prévu au prochain créneau disponible."
    ],
    "requete": "copie distante contrôle",
    "transfert": "copie locale manifeste"
  },
  "J384": {
    "mode": "classement",
    "objectif": "Comparer le classement d’un cas inédit et la référence apprise lors des répétitions.",
    "contexte": "Un exercice de reprise surprise fournit une série chronométrée et un essai à évaluer.",
    "question": "Comment t’assurer que ton appréciation du temps de reprise ne dépend pas du premier exercice ?",
    "indice": "Prédis le verdict du nouveau cas puis reconstruis le vote avec les valeurs voisines.",
    "mesure": "temps de réouverture du service",
    "unite": "min",
    "reference": 14
  },
  "J385": {
    "mode": "recherche",
    "objectif": "Choisir la source qui justifie une modification précise après le retour d’expérience.",
    "contexte": "Une revue des changements rapproche plan de continuité, plan de reprise et politique de sécurité.",
    "question": "Quelle modification est justifiée par une mesure de restauration et laquelle relève de la continuité ?",
    "indice": "Reformule « plan reprise révision » avec un terme plus précis. Vérifie si le passage de tête répond encore au besoin.",
    "documents": [
      "Compte rendu. La révision du plan de reprise intègre la mesure issue de la dernière restauration.",
      "Décision. La continuité du service guichet conserve une priorité élevée dans le scénario.",
      "Charte. La politique de sécurité demande une revue lors d’un changement de périmètre."
    ],
    "requete": "plan reprise révision",
    "transfert": "continuité priorité"
  },
  "J386": {
    "mode": "recherche",
    "objectif": "Relier la recherche d’une preuve à sa version et préciser la limite du classement lexical.",
    "contexte": "Un audit de démonstration porte sur un inventaire de pièces de versions différentes.",
    "question": "Quels mots de la recherche t’aident à éviter de citer une pièce historique à la place de la version auditée ?",
    "indice": "Compare les mots communs à « version auditée » dans les deux premiers passages. Cherche le fait qui les départage.",
    "documents": [
      "Index. La version auditée du rapport est référencée par l’identifiant Revue-6.",
      "Archive. La pièce historique correspond à une autre période de collecte.",
      "Note. La synthèse générale renvoie aux preuves classées par thème."
    ],
    "requete": "version auditée",
    "transfert": "pièce historique"
  },
  "J387": {
    "mode": "classement",
    "objectif": "Reproduire le vote des voisins avant de le comparer au verdict de contrôle.",
    "contexte": "Un lot système et réseau contient un délai nouveau dont le verdict a été masqué.",
    "question": "Pour le cas d’examen, quels voisins justifient ta prévision de délai inhabituel ?",
    "indice": "Commence par le signal mesuré et distingue le verdict automatique de ton interprétation.",
    "mesure": "délai du contrôle réseau",
    "unite": "ms",
    "reference": 85
  },
  "J388": {
    "mode": "anomalie",
    "objectif": "Choisir un seuil à partir d’une médiane et expliquer une erreur du détecteur.",
    "contexte": "Un jeu de révision rassemble des écarts de temps après restauration de base.",
    "question": "Comment défendrais-tu ton seuil de revue lors d’une restitution sans notes ?",
    "indice": "Appuie-toi sur une mesure proche de la limite et une autre nettement plus éloignée.",
    "mesure": "durée du test de restauration",
    "unite": "min",
    "reference": 17
  },
  "J389": {
    "mode": "recherche",
    "objectif": "Présenter la source correspondant à chaque question et expliquer l’écart d’interprétation.",
    "contexte": "Un jury fictif formule deux questions qui semblent se contredire sur l’état du service.",
    "question": "Avant de prendre parti entre deux mesures, quelle différence de fenêtre dois-tu examiner ?",
    "indice": "Observe le premier rang pour « disponibilité matin fenêtre courte », puis formule ce que ce passage permet réellement d’affirmer.",
    "documents": [
      "Mesure. La disponibilité du matin est calculée sur une fenêtre courte de dix minutes.",
      "Mesure. La moyenne de la soirée couvre une heure complète de service.",
      "Avis. Une question du jury porte sur la représentativité des mesures."
    ],
    "requete": "disponibilité matin fenêtre courte",
    "transfert": "moyenne soirée"
  },
  "J390": {
    "mode": "recherche",
    "objectif": "Retrouver la preuve d’une correction finale puis identifier une piste d’amélioration déjà connue.",
    "contexte": "Si cette journée est travaillée, les corrections finales sont triées à partir de la revue précédente. Le repos planifié clôt la séance sans exercice.",
    "question": "Pour une journée travaillée, quelle correction peux-tu déclarer vérifiée et quelle piste doit rester ouverte ?",
    "indice": "Repère les mots de la requête « correction finale confirmée », puis cite une phrase complète du passage retenu.",
    "documents": [
      "Revue. La correction finale de l’index est confirmée par le test du lien vers la preuve.",
      "Feuille. La piste d’amélioration future est de rejouer le même test sur la prochaine révision.",
      "Historique. Le dossier précédent est archivé avec ses commentaires."
    ],
    "requete": "correction finale confirmée",
    "transfert": "piste amélioration future"
  }
});
