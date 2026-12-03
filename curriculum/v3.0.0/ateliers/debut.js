Object.assign(window.ATELIERS, {
  "J001": {
    "mode": "recherche",
    "objectif": "Choisir la fiche qui indique si une observation entre dans le périmètre du journal.",
    "contexte": "Périmètre du journal. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quelle phrase justifie la décision d’inclure une machine ?",
    "indice": "Cherche le mot qui décrit la décision, puis lis le passage entier.",
    "documents": [
      "Périmètre du lab : seules les machines fictives inscrites dans l’inventaire font partie de la séance.",
      "Entrée du journal : dater l’observation et noter le résultat obtenu, avec sa source.",
      "Règles de sécurité : une action sur le service demande un retour arrière préparé."
    ],
    "requete": "machines dans le périmètre du lab",
    "transfert": "dater une observation dans le journal"
  },
  "J002": {
    "mode": "classement",
    "objectif": "Comparer une mesure de pression mémoire à des relevés étiquetés sur le même poste.",
    "contexte": "Le poste d’analyse a deux usages : inventaire léger et traitement de rapports. Ton équipe relit les périodes de forte pression mémoire.",
    "question": "Pour quel relevé faudrait-il demander une mesure de confirmation, et quel voisin appuie ton choix ?",
    "indice": "La mémoire utilisée inclut aussi le cache.",
    "mesure": "pression mémoire",
    "unite": "%",
    "reference": 48
  },
  "J003": {
    "mode": "recherche",
    "objectif": "Retrouver la source adaptée pour inventorier un actif ou un abonnement.",
    "contexte": "Inventaire des machines. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Pourquoi deux entrées nommées « service » peuvent-elles renvoyer à des actifs différents ?",
    "indice": "Précise l’information voulue : capacité, image ou coût.",
    "documents": [
      "Inventaire des machines virtuelles : la fiche indique mémoire, stockage et hôte de chaque instance.",
      "Registre des abonnements : la fiche précise coût mensuel et prochaine date de renouvellement.",
      "Catalogue des conteneurs : chaque service possède une image versionnée et un environnement."
    ],
    "requete": "mémoire d’une machine virtuelle",
    "transfert": "date de renouvellement d’un abonnement"
  },
  "J004": {
    "mode": "classement",
    "objectif": "Identifier les relevés de latence à examiner à partir du vote de trois voisins.",
    "contexte": "La carte du lab décrit un service de catalogue et une sonde qui mesure ses réponses. Le support a annoté les relevés qui ont justifié de revoir le service.",
    "question": "Pour quel relevé le vote des voisins change-t-il entre les deux essais ?",
    "indice": "Regarde les votes autour de la frontière, puis relie la décision à un relevé du service.",
    "mesure": "temps de réponse",
    "unite": "ms",
    "reference": 120
  },
  "J005": {
    "mode": "classement",
    "objectif": "Montrer comment une étiquette de frontière modifie les erreurs sur un lot réservé.",
    "contexte": "Pour présenter sa photographie initiale, l’équipe compare les écarts de charge à des jours normaux. Un pic de fin de mois a été discuté en revue.",
    "question": "Une mesure de référence paraît atypique. Quels exemples de fonctionnement normal manquent ?",
    "indice": "Un pic de charge planifié peut appartenir à la référence.",
    "mesure": "écart à la médiane",
    "unite": "%",
    "reference": 28
  },
  "J006": {
    "mode": "recherche",
    "objectif": "Choisir un passage qui relie le besoin d’un site à un service de la PME.",
    "contexte": "Deux sites de la PME. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel mot situe le besoin sur le bon site ?",
    "indice": "Un terme métier tel que colis est plus discriminant que service.",
    "documents": [
      "Le site principal reçoit les appels du support et a besoin de la téléphonie pendant les heures ouvrées.",
      "Le dépôt distant prépare les colis à partir du catalogue des stocks et des commandes.",
      "La comptabilité échange les écritures de facturation avec le prestataire chaque vendredi."
    ],
    "requete": "appels du support et téléphonie",
    "transfert": "colis commandes et stocks du dépôt"
  },
  "J007": {
    "mode": "classement",
    "objectif": "Choisir un seuil de vote en expliquant le compromis entre fausse alerte et incident manqué.",
    "contexte": "La PME suit le temps de réponse de son catalogue pendant les heures ouvrées. Le support a déjà relu quelques fenêtres de mesure.",
    "question": "Quel réglage détecte un incident de lenteur tout en limitant les alertes inutiles ?",
    "indice": "Une réponse lente lors d’un traitement prévu peut être acceptable.",
    "mesure": "latence de réponse",
    "unite": "ms",
    "reference": 180
  },
  "J008": {
    "mode": "recherche",
    "objectif": "Distinguer preuve observable et autoévaluation dans le dossier documentaire.",
    "contexte": "Revue des compétences. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Qu’est-ce qui, dans le passage retrouvé, permettrait de vérifier une affirmation ?",
    "indice": "Relève un élément que quelqu’un pourrait consulter.",
    "documents": [
      "La preuve observable relie un essai daté à son résultat et au livrable consultable.",
      "L’autoévaluation exprime un ressenti personnel et identifie une compétence à travailler.",
      "La planification répartit les séances disponibles sur le prochain mois."
    ],
    "requete": "preuve observable essai daté",
    "transfert": "ressenti personnel et compétence à travailler"
  },
  "J009": {
    "mode": "recherche",
    "objectif": "Retrouver le document qui justifie une décision d’architecture.",
    "contexte": "Registre des risques. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel passage répond au « pourquoi » de la décision ?",
    "indice": "Essaie de remplacer risque par alternative et compare les extraits.",
    "documents": [
      "Dans un ADR, l’équipe consigne la décision retenue, les alternatives et leurs conséquences.",
      "Le registre des risques décrit la probabilité, l’impact et le contrôle prévu pour chaque scénario.",
      "L’inventaire indique le propriétaire de chaque machine et la date du relevé."
    ],
    "requete": "décision alternatives et conséquences",
    "transfert": "probabilité impact et contrôle"
  },
  "J010": {
    "mode": "classement",
    "objectif": "Comparer les alertes obtenues en classant les tâches selon les dépendances bloquées.",
    "contexte": "Avant une revue de backlog, tu tries des lots de tâches par nombre moyen de dépendances bloquées. Un tri prépare les questions de l’équipe.",
    "question": "Quelle tâche retarde plusieurs autres travaux malgré une estimation courte ?",
    "indice": "Une demande urgente peut aussi être indépendante du reste.",
    "mesure": "dépendances bloquées",
    "unite": "dépendances par tâche",
    "reference": 8
  },
  "J011": {
    "mode": "recherche",
    "objectif": "Trouver le passage qui distingue identité individuelle et appartenance à un groupe.",
    "contexte": "Inventaire des comptes. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel indice dans le texte permet de distinguer deux identifiants numériques ?",
    "indice": "Vérifie à qui est rattaché l’identifiant.",
    "documents": [
      "Un UID identifie l’utilisateur propriétaire dans les métadonnées des fichiers.",
      "Un GID identifie le groupe primaire ou un groupe supplémentaire associé au compte.",
      "Une délégation sudo autorise une opération d’administration déterminée."
    ],
    "requete": "UID utilisateur propriétaire",
    "transfert": "GID groupe primaire"
  },
  "J012": {
    "mode": "classement",
    "objectif": "Évaluer un classement de délégations en relisant ses faux positifs.",
    "contexte": "Dans le lab, des demandes de délégation sont regroupées par nombre moyen d’opérations. Les responsables ont déjà étiqueté un échantillon de demandes.",
    "question": "Quelles délégations vérifier en premier avec le propriétaire du service ?",
    "indice": "Deux rôles peuvent avoir le même nombre de droits différents.",
    "mesure": "opérations déléguées",
    "unite": "opérations par demande",
    "reference": 8
  },
  "J013": {
    "mode": "anomalie",
    "objectif": "Décrire l’effet de la tolérance sur les écarts de permissions signalés.",
    "contexte": "Pendant la revue d’un partage fictif, chaque mesure résume les écarts moyens à la matrice sur des lots de taille identique.",
    "question": "Une série de contrôles de lecture s’écarte de la référence. Quel dossier relire ?",
    "indice": "Des permissions héritées peuvent être intentionnelles.",
    "mesure": "écarts de permission constatés",
    "unite": "écarts par lot",
    "reference": 5
  },
  "J014": {
    "mode": "recherche",
    "objectif": "Sélectionner la source utile pour expliquer un refus de lecture.",
    "contexte": "Refus de lecture. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Pourquoi la seule présence du mot « groupe » peut-elle induire en erreur ?",
    "indice": "Ajoute fichier ou utilisateur selon la question posée.",
    "documents": [
      "La fiche identité associe chaque utilisateur de test à ses groupes au moment du contrôle.",
      "La fiche accès décrit le propriétaire, le groupe du fichier et les permissions de lecture.",
      "La fiche capacité contient la taille du stockage et le nombre de fichiers disponibles."
    ],
    "requete": "groupe du fichier et lecture",
    "transfert": "groupes de l’utilisateur au moment du contrôle"
  },
  "J015": {
    "mode": "classement",
    "objectif": "Utiliser un jeu de contrôle pour repérer les recettes de droits à relire.",
    "contexte": "Les mesures portent sur les écarts moyens par lot entre résultats observés et verdicts prévus. La recette contient des accès autorisés et des refus attendus.",
    "question": "Quelle série de tests suggère une régression dans le partage ?",
    "indice": "Un refus attendu est une réussite de la recette.",
    "mesure": "écarts au verdict attendu",
    "unite": "écarts par lot",
    "reference": 4
  },
  "J016": {
    "mode": "recherche",
    "objectif": "Retrouver la trace utile pour distinguer état présent et événement daté.",
    "contexte": "Démarrage des unités. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quelle fiche te dit ce qui s’est produit avant la mesure ?",
    "indice": "Distingue ordre prévu, état actuel et historique.",
    "documents": [
      "Le journal des événements conserve l’heure, l’unité concernée et le message observé.",
      "L’inventaire des processus indique le programme actif et son identifiant au moment du relevé.",
      "La carte des dépendances indique quelles unités doivent être prêtes avant les autres."
    ],
    "requete": "événement daté message et heure",
    "transfert": "programme actif et identifiant"
  },
  "J017": {
    "mode": "anomalie",
    "objectif": "Mesurer l’effet du seuil sur les alertes émises pour la route de santé.",
    "contexte": "Une sonde du lab interroge la même route à intervalles réguliers. Des fenêtres de mesure ont été annotées par la personne de permanence.",
    "question": "Quand une réponse de santé lente devient-elle un signal exploitable ?",
    "indice": "Un contrôle isolé ne mesure pas toute une indisponibilité.",
    "mesure": "temps de réponse",
    "unite": "ms",
    "reference": 110
  },
  "J018": {
    "mode": "classement",
    "objectif": "Évaluer un détecteur d’épisodes de redémarrage par rapport aux observations passées.",
    "contexte": "Le lab agrège les redémarrages par heure sur plusieurs services similaires. Certaines mises à jour étaient prévues.",
    "question": "Quels redémarrages les voisins signalent-ils après ton deuxième réglage ?",
    "indice": "Une maintenance annoncée explique parfois un regroupement.",
    "mesure": "redémarrages en une heure",
    "unite": "redémarrages par heure",
    "reference": 6
  },
  "J019": {
    "mode": "classement",
    "objectif": "Classer des lots de contrôles échoués puis examiner les erreurs du classement.",
    "contexte": "Tu travailles sur une archive fictive de sondes de santé et sur les appréciations du support. Toutes les mesures sont déjà collectées.",
    "question": "Sur ces observations archivées, lequel des services doit être examiné en premier ?",
    "indice": "Une panne de la sonde peut ressembler à une panne du service.",
    "mesure": "contrôles de santé échoués",
    "unite": "échecs par fenêtre",
    "reference": 8
  },
  "J020": {
    "mode": "anomalie",
    "objectif": "Identifier les transitions atypiques dans une série de recettes de service.",
    "contexte": "Les journaux d’une recette fournissent le délai moyen des transitions demandées. Chaque campagne utilise la même séquence de démarrage et d’arrêt.",
    "question": "Une recette de démarrage et d’arrêt est-elle semblable aux cycles habituels ?",
    "indice": "Un arrêt ordonné peut prendre plus longtemps qu’un arrêt incomplet.",
    "mesure": "retards des transitions",
    "unite": "s",
    "reference": 6
  },
  "J021": {
    "mode": "recherche",
    "objectif": "Choisir le passage qui explique l’écart entre capacité en octets et en fichiers.",
    "contexte": "Capacité des volumes. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quelle phrase explique qu’un très petit fichier puisse encore poser problème ?",
    "indice": "Observe quelle unité la fiche associe à chaque limite.",
    "documents": [
      "La capacité en octets mesure la place occupée par le contenu des fichiers.",
      "Le compteur des inodes suit les entrées utilisées pour représenter les fichiers, même petits.",
      "L’identifiant UUID désigne un volume indépendamment du nom temporaire du périphérique."
    ],
    "requete": "inodes petits fichiers",
    "transfert": "UUID nom du périphérique"
  },
  "J022": {
    "mode": "anomalie",
    "objectif": "Détecter un écart de réserve libre par rapport au comportement appris.",
    "contexte": "Un seul groupe de volumes de lab sert de référence. Une réserve exceptionnellement faible et une réserve exceptionnellement haute peuvent toutes deux appeler une explication.",
    "question": "Quel volume dispose d’une marge comparable aux essais jugés suffisants ?",
    "indice": "Les réserves utiles dépendent du rythme de croissance.",
    "mesure": "réserve libre",
    "unite": "%",
    "reference": 44
  },
  "J023": {
    "mode": "recherche",
    "objectif": "Identifier un montage de volume à partir d’un terme technique précis.",
    "contexte": "Inventaire des montages. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quelle formulation sépare l’endroit où l’on lit les données de l’identité du volume ?",
    "indice": "Compare le sens de dossier avec celui d’identifiant.",
    "documents": [
      "Le point de montage est le dossier où apparaît le contenu du volume.",
      "Le repère UUID identifie le système de fichiers et permet de le retrouver au démarrage.",
      "Les options du montage décrivent les propriétés choisies pour l’accès au volume."
    ],
    "requete": "UUID retrouver au démarrage",
    "transfert": "dossier où apparaît le contenu"
  },
  "J024": {
    "mode": "anomalie",
    "objectif": "Comparer les effets de deux tolérances sur un détecteur d’occupation.",
    "contexte": "Les mesures concernent des volumes de même taille ; les annotations décrivent les épisodes qui ont effectivement mérité une revue.",
    "question": "Un volume déclaré presque plein a-t-il les mêmes symptômes qu’un incident confirmé ?",
    "indice": "Un gros fichier encore ouvert n’apparaît pas toujours dans les totaux attendus.",
    "mesure": "occupation réelle",
    "unite": "%",
    "reference": 60
  },
  "J025": {
    "mode": "classement",
    "objectif": "Comparer le vote des voisins aux comptes rendus de campagnes de quota.",
    "contexte": "Chaque point compte les dépassements moyens par lot lors d’une campagne documentée. Certaines campagnes comportaient des dépassements attendus.",
    "question": "Quel essai de quota nécessite une relecture de son résultat attendu ?",
    "indice": "Le franchissement volontaire du quota peut faire partie du test.",
    "mesure": "dépassements observés",
    "unite": "dépassements par lot",
    "reference": 5
  },
  "J026": {
    "mode": "anomalie",
    "objectif": "Justifier la tolérance retenue pour le délai de résolution de noms.",
    "contexte": "Des fenêtres de test sur une zone DNS fictive forment une référence. Les moyennes brèves peuvent changer à cause du cache.",
    "question": "La série observée ressemble-t-elle aux épisodes de lenteur DNS déjà confirmés ?",
    "indice": "Le cache peut rendre deux requêtes successives différentes.",
    "mesure": "délai de résolution",
    "unite": "ms",
    "reference": 45
  },
  "J027": {
    "mode": "recherche",
    "objectif": "Repérer le passage qui décrit la preuve d’identité d’une session SSH.",
    "contexte": "Connexion d’administration. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Deux passages parlent de clé. Lequel répond à la question sur la machine ?",
    "indice": "Ajoute le terme hôte ou compte selon ce que tu cherches à identifier.",
    "documents": [
      "La clé publique autorisée associe la connexion au compte prévu dans le lab.",
      "La clé d’hôte permet au client de reconnaître la machine distante connue.",
      "Le journal de session conserve l’heure de début et le compte utilisé pour le test."
    ],
    "requete": "clé d’hôte reconnaître machine distante",
    "transfert": "journal heure de début de session"
  },
  "J028": {
    "mode": "classement",
    "objectif": "Évaluer les faux positifs d’un tri automatique des différences de filtrage.",
    "contexte": "Un auditeur a comparé des observations fictives à une matrice de flux approuvés. Le jeu porte sur le nombre moyen de différences par lot.",
    "question": "Quels comptes rendus de filtrage faut-il recouper avec la règle approuvée ?",
    "indice": "Un refus conforme à la matrice est un résultat normal.",
    "mesure": "écarts à la matrice",
    "unite": "écarts par lot",
    "reference": 4
  },
  "J029": {
    "mode": "anomalie",
    "objectif": "Repérer une dérive d’horloge inhabituelle dans des journaux synthétiques.",
    "contexte": "Une sonde relève l’écart d’heure absolu de clients fictifs. L’équipe dispose aussi d’annotations indépendantes issues de la revue des événements.",
    "question": "Une erreur de connexion coïncide-t-elle avec une horloge atypique ?",
    "indice": "La coïncidence de deux faits ne prouve pas une cause.",
    "mesure": "dérive mesurée",
    "unite": "s",
    "reference": 7
  },
  "J030": {
    "mode": "classement",
    "objectif": "Repérer les recettes d’accès qui s’écartent des exemples annotés.",
    "contexte": "Les demandes de test sont regroupées en lots identiques. Chaque mesure indique combien de verdicts divergent en moyenne du résultat prévu.",
    "question": "Quels essais d’accès doivent être vérifiés au regard du chemin attendu ?",
    "indice": "Le résultat normal change entre accès local et accès privé.",
    "mesure": "verdicts divergents",
    "unite": "écarts par lot",
    "reference": 5
  },
  "J031": {
    "mode": "recherche",
    "objectif": "Choisir la partie du contrat d’un script qui explique un résultat incomplet.",
    "contexte": "Contrat d’un script. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Pourquoi un code de retour seul ne décrit-il pas les observations disponibles ?",
    "indice": "Essaie une requête qui nomme ce que tu veux interpréter.",
    "documents": [
      "Les entrées décrivent les paramètres acceptés avant le début de l’inventaire.",
      "La sortie structurée précise les champs, les unités et les valeurs manquantes autorisées.",
      "Le code de retour indique la réussite ou l’échec global de l’exécution."
    ],
    "requete": "sortie structurée champs manquants",
    "transfert": "code de retour échec global"
  },
  "J032": {
    "mode": "classement",
    "objectif": "Comparer les erreurs d’un tri automatique de lots d’inventaire.",
    "contexte": "Dans des captures synthétiques, certaines lignes ne correspondent plus au format attendu par l’équipe. Chaque lot contient le même nombre de lignes.",
    "question": "Quel lot de relevés doit être contrôlé avant comparaison ?",
    "indice": "Un hôte vide peut fournir un inventaire court mais complet.",
    "mesure": "lignes illisibles par lot",
    "unite": "lignes par lot",
    "reference": 8
  },
  "J033": {
    "mode": "classement",
    "objectif": "Contrôler la qualité d’un classement des lots rejetés par un validateur.",
    "contexte": "Le collecteur reçoit des lots de même taille ; chaque mesure compte les entrées rejetées en moyenne. Les exemples de test ont été annotés séparément.",
    "question": "Quel lot suggère que les règles du validateur méritent une relecture ?",
    "indice": "Un lot construit pour être rejeté doit rester séparé du trafic normal.",
    "mesure": "entrées rejetées par lot",
    "unite": "entrées par lot",
    "reference": 9
  },
  "J034": {
    "mode": "recherche",
    "objectif": "Distinguer les causes documentées d’un inventaire partiel.",
    "contexte": "Sorties partielles. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Qu’est-ce qui justifie le passage choisi lorsque le résultat est vide ?",
    "indice": "Le mot vide ne décrit pas la cause ; utilise le fait observé.",
    "documents": [
      "Commande absente : le collecteur note que l’outil prévu est indisponible sur ce poste.",
      "Accès refusé : le collecteur note la section inaccessible pour le compte de test.",
      "Paramètre invalide : le collecteur explique quel type d’entrée est accepté."
    ],
    "requete": "outil indisponible commande absente",
    "transfert": "section inaccessible accès refusé"
  },
  "J035": {
    "mode": "anomalie",
    "objectif": "Repérer les variations de rapport qui sortent de la référence d’idempotence.",
    "contexte": "Ton équipe rejoue un inventaire sur un parc fictif stable. Le jeu de données compte les différences moyennes entre deux rapports consécutifs.",
    "question": "Quels écarts entre deux inventaires méritent une correction du script ?",
    "indice": "Un horodatage variable suffit à produire un écart sans changer le résultat utile.",
    "mesure": "différences entre deux exécutions",
    "unite": "différences par lot",
    "reference": 8
  },
  "J036": {
    "mode": "recherche",
    "objectif": "Distinguer la provenance d’une image et celle de sa configuration.",
    "contexte": "Catalogue d’images. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Pourquoi une requête vague sur la « source » peut-elle rapporter le mauvais passage ?",
    "indice": "Précise si la question porte sur le disque ou sur les paramètres.",
    "documents": [
      "Le catalogue d’images associe le disque source à une version et à une empreinte vérifiée.",
      "Le modèle de configuration contient les paramètres attendus pour chaque nouvelle instance.",
      "Le coffre local référence les valeurs confidentielles utilisées pendant le provisionnement."
    ],
    "requete": "disque source version empreinte",
    "transfert": "paramètres attendus nouvelle instance"
  },
  "J037": {
    "mode": "anomalie",
    "objectif": "Calibrer une tolérance sur les temps de création des machines virtuelles.",
    "contexte": "Un banc fictif crée des VM de même taille avec la même image. Certaines installations sont plus lentes au premier démarrage.",
    "question": "Quel provisionnement dépasse le comportement habituel sur cet hôte ?",
    "indice": "Un premier téléchargement augmente la durée d’un déploiement.",
    "mesure": "durée de création",
    "unite": "s",
    "reference": 115
  },
  "J038": {
    "mode": "classement",
    "objectif": "Tester si les annotations anciennes suffisent pour trier les recettes d’une VM neuve.",
    "contexte": "Des lots de reconstructions utilisent la même recette. Le labo a compté le nombre moyen de contrôles incomplets.",
    "question": "Quelles reconstructions présentent les mêmes lacunes que les essais à reprendre ?",
    "indice": "L’absence de mesure se distingue d’un test effectivement échoué.",
    "mesure": "contrôles incomplets",
    "unite": "contrôles par lot",
    "reference": 6
  },
  "J039": {
    "mode": "anomalie",
    "objectif": "Expliquer quelles durées de reprise un détecteur enverrait à la revue.",
    "contexte": "L’archive contient des exercices de continuité fictifs déjà terminés. Les mesures indiquent le temps séparant l’alerte et le retour du service.",
    "question": "Quelle reprise archivée semble la plus atypique pour son type de panne ?",
    "indice": "Deux causes différentes peuvent donner des durées semblables.",
    "mesure": "durée de reprise",
    "unite": "min",
    "reference": 16
  },
  "J040": {
    "mode": "recherche",
    "objectif": "Retrouver une limite documentée lors de la comparaison de plateformes.",
    "contexte": "Comparaison des inventaires. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel extrait justifie que deux valeurs soient comparables ?",
    "indice": "Observe si le passage cite la méthode ou seulement une plateforme.",
    "documents": [
      "La mesure Linux du temps de démarrage provient du journal des unités système.",
      "La mesure Windows provient du journal des événements du poste de référence.",
      "La note de comparaison conserve l’unité, le point de départ et les limites méthodologiques."
    ],
    "requete": "unité et point de départ comparaison",
    "transfert": "journal événements Windows"
  },
  "J041": {
    "mode": "recherche",
    "objectif": "Choisir la définition adaptée à une question sur un plan d’adressage.",
    "contexte": "Taille des sous-réseaux. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Pourquoi le mot réseau tout seul donne-t-il peu d’information au moteur ?",
    "indice": "Ajoute la fonction précise recherchée.",
    "documents": [
      "Le préfixe CIDR délimite la partie commune des adresses d’un réseau.",
      "La passerelle est le relais utilisé pour joindre un réseau distant.",
      "La diffusion locale annonce un message aux destinataires du même segment."
    ],
    "requete": "passerelle joindre réseau distant",
    "transfert": "préfixe CIDR partie commune"
  },
  "J042": {
    "mode": "classement",
    "objectif": "Classer les observations d’occupation de segments en comparant plusieurs seuils de vote.",
    "contexte": "La PME a mesuré la fréquentation de segments de capacité similaire. Un deuxième lot a été relu indépendamment par l’équipe réseau.",
    "question": "Quel relevé du segment change de verdict lorsque tu modifies le seuil ?",
    "indice": "Un segment réservé au management peut avoir peu de terminaux.",
    "mesure": "terminaux actifs par segment",
    "unite": "terminaux par segment",
    "reference": 35
  },
  "J043": {
    "mode": "anomalie",
    "objectif": "Relever un changement de fréquentation par rapport à une référence locale.",
    "contexte": "Les comptages moyens sur une petite agence fictive servent au futur plan d’adressage. Une forte présence ponctuelle ne suffit pas à prévoir la croissance.",
    "question": "Quels relevés s’éloignent de la plage de fréquentation du site ?",
    "indice": "Un changement d’effectif peut déplacer la référence.",
    "mesure": "adresses actives par jour",
    "unite": "adresses par jour",
    "reference": 42
  },
  "J044": {
    "mode": "recherche",
    "objectif": "Trouver la règle documentaire qui permet de relire une incohérence d’adressage.",
    "contexte": "Relecture du plan IP. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel élément de la fiche peut être vérifié dans le plan fictif ?",
    "indice": "Repère la relation entre les deux plages ou entre la passerelle et le segment.",
    "documents": [
      "Un chevauchement apparaît lorsque deux plages prévues contiennent des adresses communes.",
      "Une passerelle incohérente se trouve hors de la plage utilisable du segment prévu.",
      "Un masque exprime combien de bits délimitent le réseau dans l’adresse considérée."
    ],
    "requete": "chevauchement plages adresses communes",
    "transfert": "passerelle hors plage du segment"
  },
  "J045": {
    "mode": "anomalie",
    "objectif": "Tester un seuil d’écart sur la durée de validation d’un plan d’adressage.",
    "contexte": "La même suite de vérifications a tourné sur plusieurs versions fictives d’un plan. Les durées de référence et le lot d’évaluation sont distincts.",
    "question": "Quel lot de contrôles automatisés présente une durée inhabituelle ?",
    "indice": "Des lots de tailles différentes ne sont pas directement comparables.",
    "mesure": "durée des validations",
    "unite": "s",
    "reference": 14
  },
  "J046": {
    "mode": "recherche",
    "objectif": "Séparer description de la topologie et décision de routage dans un corpus.",
    "contexte": "Chemin des données. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quelle phrase aide à expliquer la différence entre calculer un trajet et le parcourir ?",
    "indice": "Précise le verbe qui correspond à l’activité recherchée.",
    "documents": [
      "La topologie recense les nœuds et les liens physiques ou simulés du lab.",
      "Le plan de contrôle construit les routes connues et tient à jour les informations de voisinage.",
      "Le plan de données transmet les paquets selon la décision disponible."
    ],
    "requete": "routes connues informations de voisinage",
    "transfert": "nœuds et liens de la topologie"
  },
  "J047": {
    "mode": "classement",
    "objectif": "Classer les délais de mise en service de liens en s’appuyant sur trois voisins.",
    "contexte": "Un outil de maquette a archivé le délai nécessaire pour déclarer chaque lien disponible. Les cas relus couvrent plusieurs recettes nominales.",
    "question": "Quels liens de la topologie simulée ont un démarrage atypique ?",
    "indice": "Un lien attendu plus tard peut être sain.",
    "mesure": "temps de mise en service",
    "unite": "s",
    "reference": 11
  },
  "J048": {
    "mode": "anomalie",
    "objectif": "Repérer un délai atypique sur un ensemble de trajets documentés.",
    "contexte": "Les mesures suivent des demandes fictives entre deux points de la même maquette. Un trajet de secours peut augmenter le délai sans interrompre le service.",
    "question": "Quelle observation reste à examiner même si tu élargis la tolérance ?",
    "indice": "Un coût de routage et un délai mesuré sont deux grandeurs différentes.",
    "mesure": "délai de parcours",
    "unite": "ms",
    "reference": 26
  },
  "J049": {
    "mode": "anomalie",
    "objectif": "Comparer les alertes de convergence avec les appréciations des essais archivés.",
    "contexte": "Les journaux d’exercices terminés indiquent le délai de retour à un chemin stable. L’activité consiste à interpréter ces traces.",
    "question": "Quel temps de convergence est assez éloigné des exemples habituels pour être revu ?",
    "indice": "Une observation unique ne représente pas toutes les bascules.",
    "mesure": "temps de convergence",
    "unite": "s",
    "reference": 9
  },
  "J050": {
    "mode": "anomalie",
    "objectif": "Évaluer sur un lot inédit les alertes de durée de reconstruction.",
    "contexte": "Le lab conserve les durées mesurées pour reconstruire une topologie de référence. Les observations proviennent d’exercices comparables.",
    "question": "Quel essai de reconstruction justifie une comparaison avec la baseline ?",
    "indice": "Refaire une mesure permet de départager variation et incident durable.",
    "mesure": "durée de reconstruction",
    "unite": "s",
    "reference": 125
  },
  "J051": {
    "mode": "recherche",
    "objectif": "Retrouver la source qui décrit le rôle d’un port dans un segment.",
    "contexte": "Trafic de diffusion. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel élément permet au moteur de distinguer deux fiches parlant de réseau virtuel ?",
    "indice": "Ajoute le type d’équipement à chaque extrémité.",
    "documents": [
      "Un port access présente un seul réseau virtuel au terminal raccordé.",
      "Un trunk transporte plusieurs réseaux virtuels entre deux équipements.",
      "Le mécanisme STP évite les cycles lors de la construction de l’arbre de commutation."
    ],
    "requete": "trunk plusieurs réseaux virtuels",
    "transfert": "access terminal raccordé"
  },
  "J052": {
    "mode": "anomalie",
    "objectif": "Calibrer une tolérance pour le délai de réponse des passerelles virtuelles.",
    "contexte": "Une sonde mesure un aller-retour moyen depuis des postes fictifs vers leur passerelle. Les plages de référence proviennent du même environnement.",
    "question": "Quel segment a besoin d’une mesure de confirmation ?",
    "indice": "La charge de la sonde peut modifier son délai.",
    "mesure": "délai vers la passerelle",
    "unite": "ms",
    "reference": 18
  },
  "J053": {
    "mode": "classement",
    "objectif": "Évaluer le tri des lots d’inventaire qui divergent du plan de segments.",
    "contexte": "La revue porte sur le nombre moyen d’écarts par lot entre configuration déclarée et inventaire approuvé. Le verdict final appartient à l’équipe.",
    "question": "Dans quel lot d’inventaire relire les associations de segments ?",
    "indice": "Un écart de libellé peut aussi produire deux lignes différentes.",
    "mesure": "écarts à la liste prévue par lot",
    "unite": "écarts par lot",
    "reference": 6
  },
  "J054": {
    "mode": "anomalie",
    "objectif": "Distinguer une variation de trafic ordinaire d’un épisode à examiner.",
    "contexte": "Des lots synthétiques résument la fréquence des changements de niveau de trafic sur une maquette. Chaque épisode a déjà été observé.",
    "question": "Quel lot de relevés archivés doit-on examiner lorsque la charge varie ?",
    "indice": "Un pic bref suffit à déplacer la mesure sans indiquer sa cause.",
    "mesure": "variations de trafic par minute",
    "unite": "variations par minute",
    "reference": 19
  },
  "J055": {
    "mode": "anomalie",
    "objectif": "Mesurer la sensibilité d’un détecteur au temps de contrôle de l’isolation.",
    "contexte": "Les campagnes d’isolation fictives exécutent le même nombre de contrôles ; tu compares leur durée moyenne et les verdicts de la revue.",
    "question": "Quelle durée de contrôle suggère une vérification supplémentaire ?",
    "indice": "Le temps passé ne révèle pas à lui seul si le test a réussi.",
    "mesure": "durée d’une recette",
    "unite": "s",
    "reference": 32
  },
  "J056": {
    "mode": "recherche",
    "objectif": "Sélectionner la bonne procédure d’observation pour une dépendance réseau.",
    "contexte": "Diagnostic des services réseau. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Comment éviter de confondre adresse attribuée et adresse obtenue par résolution ?",
    "indice": "Cherche l’objet observable : bail, nom ou horloge.",
    "documents": [
      "Le service DHCP fournit un bail avec une adresse et une durée de validité.",
      "Le service DNS associe un nom à une réponse de résolution mise en cache.",
      "Le service de temps fournit une référence pour comparer les horloges des machines."
    ],
    "requete": "bail adresse durée de validité",
    "transfert": "référence comparer les horloges"
  },
  "J057": {
    "mode": "anomalie",
    "objectif": "Identifier les délais inhabituels lors de l’attribution d’un bail.",
    "contexte": "Des clients fictifs d’un même segment demandent un bail. Les exemples de référence regroupent les durées observées pendant les fenêtres habituelles.",
    "question": "Quel lot de demandes prend plus de temps que les attributions typiques ?",
    "indice": "Un premier bail et son renouvellement suivent des échanges différents.",
    "mesure": "durée d’attribution",
    "unite": "ms",
    "reference": 160
  },
  "J058": {
    "mode": "classement",
    "objectif": "Classer des temps de transit inter-zones puis vérifier les erreurs de classement.",
    "contexte": "Des demandes autorisées traversent deux zones fictives. Les mesures représentent les délais moyens calculés sur des fenêtres de même taille.",
    "question": "Quels trajets autorisés doivent être mesurés une seconde fois ?",
    "indice": "Comparer des mesures prises dans une même zone réduit la confusion.",
    "mesure": "temps de passage",
    "unite": "ms",
    "reference": 14
  },
  "J059": {
    "mode": "classement",
    "objectif": "Expliquer le lien entre le seuil et les attentes de bail signalées.",
    "contexte": "Les temps d’obtention de bail viennent d’un exercice de support archivé. L’équipe a annoté les épisodes où elle a dû intervenir.",
    "question": "Dans quel lot une attente semblable à un incident mérite-t-elle une enquête ?",
    "indice": "Un délai élevé n’identifie pas la règle ou le service responsable.",
    "mesure": "attente d’un bail",
    "unite": "s",
    "reference": 12
  },
  "J060": {
    "mode": "anomalie",
    "objectif": "Tester un détecteur d’écarts sur la durée de recettes de communication.",
    "contexte": "Le jeu compare des campagnes de même taille sur des chemins de lab prévus. Une campagne atypique doit pouvoir être examinée ligne par ligne.",
    "question": "Quelle exécution de la matrice diffère des recettes représentatives ?",
    "indice": "Les refus attendus peuvent prendre plus longtemps qu’un succès.",
    "mesure": "durée de vérification",
    "unite": "s",
    "reference": 74
  },
  "J061": {
    "mode": "recherche",
    "objectif": "Retrouver le critère utile dans un comparatif de liaisons privées.",
    "contexte": "Comparaison des VPN. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quelle phrase du comparatif justifie ton choix de document ?",
    "indice": "Précise le critère avant de rechercher le nom de la solution.",
    "documents": [
      "La rubrique exploitation compare la charge de maintenance, les mises à jour et l’assistance.",
      "La rubrique gouvernance décrit la gestion des identités et la responsabilité des décisions.",
      "La rubrique budget compare le prix récurrent et le coût humain des interventions."
    ],
    "requete": "budget prix récurrent",
    "transfert": "gouvernance gestion des identités"
  },
  "J062": {
    "mode": "classement",
    "objectif": "Trier les fiches de suivi de clés publiques en mesurant les erreurs du tri.",
    "contexte": "Les lignes résument l’ancienneté des revues documentaires de lots fictifs. Elles ne contiennent aucune clé personnelle.",
    "question": "Quelles fiches méritent une vérification documentaire ?",
    "indice": "L’âge d’une fiche ne dit pas si sa clé est encore employée.",
    "mesure": "âge des fiches de suivi",
    "unite": "jours",
    "reference": 75
  },
  "J063": {
    "mode": "anomalie",
    "objectif": "Tester un seuil de détection sur les temps de trajet d’un tunnel privé.",
    "contexte": "Une sonde a conservé des délais sur un trajet de lab connu. L’atelier travaille exclusivement sur ces mesures fictives.",
    "question": "Quelle mesure d’un chemin privé ressemble aux périodes à examiner ?",
    "indice": "Le tunnel peut allonger la route même en fonctionnement normal.",
    "mesure": "temps aller-retour",
    "unite": "ms",
    "reference": 38
  },
  "J064": {
    "mode": "classement",
    "objectif": "Comparer les fausses alertes et les silences manqués dans des relevés périodiques.",
    "contexte": "Les événements de présence de pairs de lab ont été agrégés par fenêtre. Tu disposes du délai moyen depuis le dernier relevé.",
    "question": "Quelle période sans nouvelle observation semble atypique ?",
    "indice": "Le silence d’un pair inactif peut être normal.",
    "mesure": "âge de la dernière observation",
    "unite": "s",
    "reference": 45
  },
  "J065": {
    "mode": "anomalie",
    "objectif": "Identifier les campagnes de contrôle privé dont la durée mérite une revue.",
    "contexte": "Les mesures portent sur une recette archivée des chemins d’administration. Le verdict de chaque contrôle existe indépendamment du chronométrage.",
    "question": "Quelle série de vérifications s’écarte de la référence du lab ?",
    "indice": "La durée ne remplace pas le verdict de chaque contrôle.",
    "mesure": "durée des contrôles",
    "unite": "s",
    "reference": 37
  },
  "J066": {
    "mode": "recherche",
    "objectif": "Sélectionner l’observation qui répond à une hypothèse réseau précise.",
    "contexte": "Ordre d’investigation. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel résultat permettrait de confirmer que la requête est arrivée à l’application ?",
    "indice": "Choisis une observation à la bonne couche.",
    "documents": [
      "La fiche liaison décrit l’état du lien et l’instant du dernier changement physique.",
      "La fiche résolution note le nom demandé, la réponse DNS et son délai.",
      "La fiche application recense le statut HTTP et la durée du traitement côté service."
    ],
    "requete": "nom demandé réponse DNS",
    "transfert": "statut HTTP durée du traitement"
  },
  "J067": {
    "mode": "anomalie",
    "objectif": "Identifier les pointes de gigue qui dépendent du choix de tolérance.",
    "contexte": "Les relevés résument la variation du temps aller-retour d’une liaison fictive pendant des fenêtres comparables.",
    "question": "Quelle fenêtre de gigue mérite une seconde série de mesures ?",
    "indice": "Deux liaisons de même délai moyen peuvent avoir des gigues très différentes.",
    "mesure": "variation du délai",
    "unite": "ms",
    "reference": 12
  },
  "J068": {
    "mode": "recherche",
    "objectif": "Retrouver le passage qui situe une observation dans une chronologie réseau.",
    "contexte": "Chronologie d’une connexion. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Pourquoi deux passages parlant de connexion ne décrivent-ils pas le même événement ?",
    "indice": "Relève un verbe propre à chaque étape.",
    "documents": [
      "Une résolution DNS associe un nom à une adresse avant l’ouverture de la connexion.",
      "Une connexion TCP établit le transport entre les deux extrémités.",
      "La négociation TLS établit les paramètres de chiffrement de la session."
    ],
    "requete": "paramètres chiffrement négociation TLS",
    "transfert": "nom adresse résolution DNS"
  },
  "J069": {
    "mode": "classement",
    "objectif": "Classer les attentes relevées dans des traces sans attribuer automatiquement une cause.",
    "contexte": "Le jeu conserve uniquement les durées de traces réseau fictives ; plusieurs événements bénins peuvent conduire à la même attente.",
    "question": "Quel lot d’attentes est éloigné des mesures du chemin de référence ?",
    "indice": "Un écart de durée peut avoir plusieurs causes incompatibles.",
    "mesure": "durée des attentes",
    "unite": "ms",
    "reference": 56
  },
  "J070": {
    "mode": "anomalie",
    "objectif": "Évaluer si une nouvelle exécution de recette suit la référence apprise.",
    "contexte": "Un tableau synthétique agrège les temps des campagnes réseau récurrentes avant leur présentation en revue.",
    "question": "La recette complète ressemble-t-elle aux campagnes archivées ?",
    "indice": "Une recette peut se terminer vite si un contrôle a été omis.",
    "mesure": "durée de la campagne",
    "unite": "s",
    "reference": 120
  },
  "J071": {
    "mode": "recherche",
    "objectif": "Choisir la référence expliquant un partage de ressources virtuelles.",
    "contexte": "Capacité d’un hôte. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel passage permet de justifier que la somme des allocations dépasse la capacité de l’hôte ?",
    "indice": "Relève la relation entre promesse de ressource et matériel disponible.",
    "documents": [
      "Le surengagement réserve aux VM une capacité totale supérieure à la ressource physique disponible.",
      "La topologie NUMA regroupe des processeurs et la mémoire qui leur est proche.",
      "Le domaine de panne délimite les machines susceptibles d’être perdues ensemble."
    ],
    "requete": "capacité totale ressource physique surengagement",
    "transfert": "processeurs mémoire proche NUMA"
  },
  "J072": {
    "mode": "anomalie",
    "objectif": "Justifier une alerte sur la mémoire active d’un hôte de lab.",
    "contexte": "Un hôte fictif de 32 Gio accueille un groupe de machines stables. Certains relevés proviennent d’une fenêtre de traitement planifié.",
    "question": "Quelle observation du poste est inhabituelle pendant une charge comparable ?",
    "indice": "La consommation le week-end peut décaler la référence.",
    "mesure": "mémoire active",
    "unite": "Gio",
    "reference": 10
  },
  "J073": {
    "mode": "classement",
    "objectif": "Comparer des prédictions de taille de VM à la décision humaine de revue.",
    "contexte": "Des demandes fictives de capacités ont été annotées avant validation. Les mesures indiquent la quantité de mémoire demandée par instance.",
    "question": "Quelle demande de mémoire mérite une revue humaine avant dimensionnement ?",
    "indice": "Le nombre de VM ne dit pas quelle VM consomme.",
    "mesure": "mémoire demandée",
    "unite": "Gio",
    "reference": 6
  },
  "J074": {
    "mode": "anomalie",
    "objectif": "Déterminer combien d’alertes dépendent du seuil de pression retenu.",
    "contexte": "Le jeu résume des latences mémoire de fenêtres comparables sur un hôte de maquette. Une médiane sert à représenter les fenêtres ordinaires.",
    "question": "Quel point reste atypique après avoir ajusté la tolérance ?",
    "indice": "Un seuil très serré peut signaler chaque variation ordinaire.",
    "mesure": "temps d’attente mémoire",
    "unite": "ms",
    "reference": 22
  },
  "J075": {
    "mode": "anomalie",
    "objectif": "Repérer les pointes de consommation inhabituelles dans un plan de capacité.",
    "contexte": "Un serveur de lab de 32 Gio mesure le maximum consommé sur chaque fenêtre. Des observations distinctes ont été réservées à l’évaluation.",
    "question": "Quelle pointe justifierait de revoir la marge disponible sur l’hôte ?",
    "indice": "La capacité maximale n’est pas une bonne estimation de la charge usuelle.",
    "mesure": "consommation de pointe",
    "unite": "Gio",
    "reference": 11
  },
  "J076": {
    "mode": "recherche",
    "objectif": "Identifier le document qui relie une image source à une instance précise.",
    "contexte": "Traçabilité des images. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Pourquoi une description de ce qui est demandé ne prouve-t-elle pas que la machine existe ?",
    "indice": "Cherche les mots qui distinguent la demande et le relevé.",
    "documents": [
      "Le manifeste d’image associe le disque source à son empreinte et à son origine.",
      "Les données cloud-init décrivent le nom et les réglages demandés au premier démarrage.",
      "L’inventaire d’instances recense les machines effectivement créées et la date du relevé."
    ],
    "requete": "disque source empreinte origine",
    "transfert": "nom réglages premier démarrage"
  },
  "J077": {
    "mode": "anomalie",
    "objectif": "Repérer des temps de vérification inhabituels dans le catalogue d’images.",
    "contexte": "Un serveur fictif vérifie des images de taille comparable. Chaque mesure décrit la durée moyenne des vérifications sur un lot.",
    "question": "Quel contrôle d’image prend un temps inhabituel ?",
    "indice": "Une grande image vérifiée entièrement peut prendre plus longtemps.",
    "mesure": "temps de vérification",
    "unite": "s",
    "reference": 42
  },
  "J078": {
    "mode": "classement",
    "objectif": "Calibrer un tri des temps de création pour relire un inventaire de VM.",
    "contexte": "Un jeu de recettes synthétiques couvre les quatre profils de VM. Les demandes d’examen ont été annotées au moment de la revue.",
    "question": "Quel délai de création d’une VM doit être expliqué dans l’inventaire ?",
    "indice": "Deux profils de VM peuvent avoir des temps de création différents.",
    "mesure": "temps de création",
    "unite": "s",
    "reference": 95
  },
  "J079": {
    "mode": "classement",
    "objectif": "Classer les durées d’initialisation et examiner un cas mal classé.",
    "contexte": "Les premiers démarrages de VM ont été chronométrés et relus. La durée est un signal disponible avant l’étude des journaux détaillés.",
    "question": "Quels premiers démarrages ressemblent à ceux déjà annotés à examiner ?",
    "indice": "Une étape réseau lente peut rallonger une initialisation réussie.",
    "mesure": "durée d’initialisation",
    "unite": "s",
    "reference": 78
  },
  "J080": {
    "mode": "anomalie",
    "objectif": "Justifier un seuil d’écart pour les temps de reconstruction d’une VM.",
    "contexte": "Une archive du lab fictif indique les durées des reconstructions terminées. La même base sert aux deux essais.",
    "question": "Quelle reconstruction semble différente des essais de référence ?",
    "indice": "Une reconstruction complète et une restauration partielle ne sont pas équivalentes.",
    "mesure": "durée de reconstruction",
    "unite": "min",
    "reference": 14
  },
  "J081": {
    "mode": "recherche",
    "objectif": "Retrouver l’explication d’une différence entre taille apparente et occupée.",
    "contexte": "Occupation du disque virtuel. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quelle phrase aide à expliquer qu’un grand disque apparent occupe encore peu d’espace ?",
    "indice": "Précise si la question porte sur la réservation ou la dépendance.",
    "documents": [
      "L’allocation fine réserve progressivement des blocs physiques à mesure des écritures.",
      "Le disque parent conserve les blocs communs dont dépend une image dérivée.",
      "Le cache conserve temporairement certaines données pour accélérer une lecture ultérieure."
    ],
    "requete": "allocation fine blocs physiques écritures",
    "transfert": "disque parent image dérivée"
  },
  "J082": {
    "mode": "anomalie",
    "objectif": "Examiner les erreurs de détection d’une croissance atypique d’image disque.",
    "contexte": "Une série d’essais fictifs mesure la croissance physique d’une image après des lots d’écritures de taille comparable.",
    "question": "Quel lot a fait croître l’image plus que prévu ?",
    "indice": "La croissance dépend de la nature des écritures.",
    "mesure": "croissance par lot",
    "unite": "Mio",
    "reference": 48
  },
  "J083": {
    "mode": "anomalie",
    "objectif": "Expliquer pourquoi un détecteur signale certains montages de données.",
    "contexte": "Les journaux de montage d’un disque fictif indiquent les durées relevées entre la demande et la disponibilité du dossier.",
    "question": "Quel montage de données a mis un temps inhabituel ?",
    "indice": "Un stockage distant peut avoir un délai normal plus élevé.",
    "mesure": "temps du montage",
    "unite": "s",
    "reference": 7
  },
  "J084": {
    "mode": "anomalie",
    "objectif": "Évaluer un seuil de contrôle pour les durées de retour sur snapshot.",
    "contexte": "Le lab compare des restaurations locales sur un jeu de données fictif. La mesure porte uniquement sur le délai de retour.",
    "question": "Quelle durée de retour sur snapshot diffère de la référence ?",
    "indice": "Un retour rapide n’atteste pas l’intégrité de tous les fichiers.",
    "mesure": "temps de retour au point choisi",
    "unite": "s",
    "reference": 36
  },
  "J085": {
    "mode": "recherche",
    "objectif": "Retrouver la procédure adaptée à un besoin de récupération donné.",
    "contexte": "Solutions de conservation. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Le document en tête répond-il bien à la perte du support principal ?",
    "indice": "Lis où la copie est conservée.",
    "documents": [
      "Un snapshot dépend du stockage de l’instance et facilite un retour à un état récent.",
      "Une sauvegarde indépendante conserve une copie sur un autre support avec un test de restauration.",
      "La réplication maintient une seconde copie et peut transmettre rapidement une suppression involontaire."
    ],
    "requete": "autre support test de restauration",
    "transfert": "copie qui transmet une suppression"
  },
  "J086": {
    "mode": "recherche",
    "objectif": "Choisir le passage qui explique le chemin suivi par une VM.",
    "contexte": "Réseau d’une VM. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel passage contient une conséquence vérifiable sur un schéma ?",
    "indice": "Ajoute traduction, pont ou passerelle selon le trajet.",
    "documents": [
      "En mode bridge la VM rejoint le segment du pont virtuel comme un hôte du réseau.",
      "En mode NAT la sortie de la VM passe par une traduction d’adresse.",
      "Un réseau isolé relie les VM de son segment sans passerelle externe prévue."
    ],
    "requete": "sortie traduction adresse",
    "transfert": "segment isolé sans passerelle externe"
  },
  "J087": {
    "mode": "classement",
    "objectif": "Trier les mesures interservices de la maquette à partir d’exemples annotés.",
    "contexte": "Des requêtes de test documentées traversent un segment virtuel. Chaque observation résume un aller-retour moyen.",
    "question": "Quelle paire de services présente un délai inhabituel pour sa zone ?",
    "indice": "Une mesure hors échelle n’identifie pas un changement d’appartenance.",
    "mesure": "temps aller-retour de test",
    "unite": "ms",
    "reference": 13
  },
  "J088": {
    "mode": "anomalie",
    "objectif": "Comparer deux tolérances sur les délais d’une liaison entre deux sites.",
    "contexte": "Les relevés viennent d’un chemin privé qui relie le lab à un VPS fictif. Les deux essais réutilisent les mêmes fenêtres.",
    "question": "Quelle observation demanderait de vérifier le trajet du VPS fictif ?",
    "indice": "L’éloignement du site influe sur le délai de référence.",
    "mesure": "délai du trajet privé",
    "unite": "ms",
    "reference": 54
  },
  "J089": {
    "mode": "classement",
    "objectif": "Distinguer les connexions virtuelles à examiner dans un lot annoté.",
    "contexte": "Une archive fictive donne les délais moyens avant connexion. La mesure seule peut motiver une revue du schéma de liaison.",
    "question": "Quels résultats archivés diffèrent des connexions saines du site ?",
    "indice": "Une attente élevée ne localise pas la mauvaise attache.",
    "mesure": "attente de connexion",
    "unite": "ms",
    "reference": 85
  },
  "J090": {
    "mode": "anomalie",
    "objectif": "Repérer les chemins dont le délai s’écarte de l’architecture de référence.",
    "contexte": "Le dossier d’architecture compare des trajets synthétiques entre deux sites. La mesure répétée est le temps aller-retour.",
    "question": "Quel chemin mérite une mesure complémentaire avant d’actualiser le schéma ?",
    "indice": "Un trajet secondaire peut être fonctionnel avec un délai supérieur.",
    "mesure": "durée du trajet prévu",
    "unite": "ms",
    "reference": 45
  },
  "J091": {
    "mode": "recherche",
    "objectif": "Retrouver la limite opérationnelle d’un mécanisme de répartition.",
    "contexte": "Sondage des instances. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Pourquoi la répartition sur deux instances ne suffit-elle pas à conclure sur la disponibilité ?",
    "indice": "Cherche quel composant reste partagé.",
    "documents": [
      "La sonde de santé vérifie à intervalles définis qu’une instance répond au contrôle choisi.",
      "L’affinité de session maintient plusieurs requêtes d’un utilisateur sur la même instance.",
      "Le point de défaillance unique est un composant dont la perte interrompt tout le service."
    ],
    "requete": "affinité requêtes même utilisateur",
    "transfert": "perte unique interrompt tout service"
  },
  "J092": {
    "mode": "classement",
    "objectif": "Comparer les votes du classifieur pour des mesures de traitement applicatif.",
    "contexte": "Deux instances fictives servent le même type de demande. Le support a étiqueté des fenêtres de traitement comme ordinaires ou à examiner.",
    "question": "Quelle mesure hésites-tu à classer lorsque tu regardes les trois voisins ?",
    "indice": "La taille de la requête peut expliquer une différence.",
    "mesure": "temps de traitement",
    "unite": "ms",
    "reference": 105
  },
  "J093": {
    "mode": "anomalie",
    "objectif": "Évaluer un détecteur de changements de distribution des requêtes.",
    "contexte": "Un répartiteur fictif adresse une instance de référence. Les mesures donnent son taux moyen de demandes pour chaque fenêtre.",
    "question": "Quelle fenêtre suggère une distribution inhabituelle du trafic ?",
    "indice": "Des requêtes lourdes changent la charge sans changer leur nombre.",
    "mesure": "demandes reçues par seconde",
    "unite": "demandes par seconde",
    "reference": 80
  },
  "J094": {
    "mode": "classement",
    "objectif": "Mesurer l’effet du seuil sur les retraits tardifs signalés.",
    "contexte": "Une archive de recettes synthétiques indique le délai entre un signal de santé et le retrait observé d’une instance.",
    "question": "Quelle durée observée entre défaut et retrait s’écarte de la référence ?",
    "indice": "La fréquence des contrôles limite la précision de la mesure.",
    "mesure": "délai de retrait",
    "unite": "s",
    "reference": 15
  },
  "J095": {
    "mode": "anomalie",
    "objectif": "Expliquer quelles reprises du répartiteur le modèle proposerait d’examiner.",
    "contexte": "Le compte rendu du lab contient des durées de retour au service et des annotations humaines sur des reprises archivées.",
    "question": "Quelle réparation apparaît atypique dans les archives ?",
    "indice": "Un retour rapide ne prouve pas l’absence d’un point de défaillance unique.",
    "mesure": "temps de retour au service",
    "unite": "s",
    "reference": 70
  },
  "J096": {
    "mode": "anomalie",
    "objectif": "Comparer les écarts de croissance du stockage à une référence apprise.",
    "contexte": "Un service fictif suit la quantité de données ajoutée par semaine. Le lot conserve des semaines ordinaires et des événements exceptionnels.",
    "question": "Quelle semaine mérite de revoir l’hypothèse de croissance ?",
    "indice": "Une migration ponctuelle n’annonce pas forcément une nouvelle tendance.",
    "mesure": "volume ajouté par semaine",
    "unite": "Gio",
    "reference": 24
  },
  "J097": {
    "mode": "classement",
    "objectif": "Justifier le classement de durées de reconstruction à partir de cas voisins.",
    "contexte": "La revue de capacité d’un petit site utilise des mesures de reconstruction sur des images de taille voisine.",
    "question": "Quelle reconstruction a un profil inhabituel pour les images comparables ?",
    "indice": "Débit réseau et occupation disque influencent tous deux la durée.",
    "mesure": "durée de reconstruction",
    "unite": "min",
    "reference": 18
  },
  "J098": {
    "mode": "recherche",
    "objectif": "Comparer des offres d’hébergement en citant le critère pertinent.",
    "contexte": "Comparaison des hébergements. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel passage fait apparaître une contrainte que le prix seul ne couvre pas ?",
    "indice": "Reformule la requête avec le besoin opérationnel.",
    "documents": [
      "La fiche coût tient compte du tarif mensuel et des frais liés au trafic sortant.",
      "La fiche capacité documente mémoire disponible et marge pour une croissance future.",
      "La fiche reprise précise la durée mesurée pour restaurer le service après perte de l’hôte."
    ],
    "requete": "tarif mensuel frais trafic",
    "transfert": "durée restaurer après perte hôte"
  },
  "J099": {
    "mode": "anomalie",
    "objectif": "Repérer les temps de reprise qui dépendent du choix de tolérance.",
    "contexte": "Les observations décrivent des reprises de VM déjà terminées sur un environnement fictif. Certaines périodes coïncident avec une forte charge.",
    "question": "Quelle reprise archivée demande une analyse détaillée ?",
    "indice": "La durée n’atteste pas la validité des données restaurées.",
    "mesure": "temps de reprise",
    "unite": "min",
    "reference": 17
  },
  "J100": {
    "mode": "classement",
    "objectif": "Mesurer les erreurs d’un tri de prévisions de coût en vue de la revue de phase.",
    "contexte": "Le budget d’un lab fictif comporte plusieurs hypothèses mensuelles. Des évaluateurs ont indiqué quelles estimations méritent une vérification détaillée.",
    "question": "Quelle hypothèse de charge mérite une mesure avant présentation ?",
    "indice": "Une projection ponctuelle ne donne pas une garantie budgétaire.",
    "mesure": "coût de pointe estimé",
    "unite": "€",
    "reference": 65
  },
  "J101": {
    "mode": "recherche",
    "objectif": "Choisir le passage expliquant le rôle d’un service d’identité.",
    "contexte": "Services d’identité. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Pourquoi deux réponses contenant « identité » peuvent-elles décrire des fonctions différentes ?",
    "indice": "Ajoute ticket ou attribut en fonction de l’objet recherché.",
    "documents": [
      "LDAP permet d’interroger les entrées de l’annuaire et leurs attributs.",
      "Kerberos s’appuie sur des tickets datés pour reconnaître une identité.",
      "Le service DNS publie les noms et emplacements utiles à la découverte des serveurs."
    ],
    "requete": "entrées annuaire attributs LDAP",
    "transfert": "tickets datés identité Kerberos"
  },
  "J102": {
    "mode": "recherche",
    "objectif": "Sélectionner le passage qui motive un choix d’annuaire pour un parc fictif.",
    "contexte": "Choix de l’annuaire. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel document donne une justification et lequel apporte des faits sur le parc ?",
    "indice": "Utilise un mot qui désigne ce que tu dois démontrer.",
    "documents": [
      "Le dossier clients recense les postes Linux et Windows qui devront rejoindre le domaine.",
      "Le dossier exploitation recense les compétences disponibles pour maintenir l’annuaire.",
      "L’ADR compare les options et consigne la raison du choix ainsi que ses limites."
    ],
    "requete": "raison du choix options limites",
    "transfert": "postes Linux Windows rejoindre domaine"
  },
  "J103": {
    "mode": "anomalie",
    "objectif": "Détecter les durées d’inscription de clients qui méritent une vérification.",
    "contexte": "Des inscriptions de machines fictives dans un annuaire ont été chronométrées. Les mesures comparées concernent la même catégorie de client.",
    "question": "Quel rattachement est inhabituellement long ?",
    "indice": "La disponibilité de la résolution de noms influe sur le délai.",
    "mesure": "durée d’inscription du client",
    "unite": "s",
    "reference": 26
  },
  "J104": {
    "mode": "classement",
    "objectif": "Évaluer les erreurs de classement des écarts d’horloge d’un annuaire.",
    "contexte": "Des relevés anonymes d’un exercice clos associent une dérive absolue à une décision de revue. Les causes détaillées restent dans les journaux de l’exercice.",
    "question": "Quelle mesure d’horloge est atypique dans les échecs archivés ?",
    "indice": "Un écart significatif mérite une vérification indépendante de l’heure de référence.",
    "mesure": "écart des horloges",
    "unite": "s",
    "reference": 10
  },
  "J105": {
    "mode": "anomalie",
    "objectif": "Évaluer la tolérance d’un contrôle des temps de réponse d’identité.",
    "contexte": "Une recette régulière chronomètre la réponse du service d’identité du lab. L’atelier compare ces temps à des retours humains archivés.",
    "question": "Quels résultats demandent une vérification des journaux synthétiques ?",
    "indice": "Un délai seul ne dit pas si une identité a été vérifiée.",
    "mesure": "délai de réponse",
    "unite": "ms",
    "reference": 90
  },
  "J106": {
    "mode": "recherche",
    "objectif": "Séparer les besoins opérationnels de trois rôles dans une matrice fictive.",
    "contexte": "Matrice des rôles. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel passage fonde la réponse sur un besoin plutôt que sur l’intitulé du rôle ?",
    "indice": "Compare les verbes qui décrivent le travail de chaque rôle.",
    "documents": [
      "Le support traite les demandes d’assistance et documente les incidents des utilisateurs.",
      "Le rôle base de données suit le stockage, les requêtes et la disponibilité du service SQL.",
      "L’audit consulte les traces et vérifie que les décisions d’accès possèdent une justification."
    ],
    "requete": "assistance demandes utilisateurs",
    "transfert": "traces décisions accès justification"
  },
  "J107": {
    "mode": "classement",
    "objectif": "Tester la sensibilité d’un classement des lots d’attribution de groupes.",
    "contexte": "Le jeu compte le nombre moyen de groupes par compte sur des lots de même taille. Certains contextes professionnels exigent plusieurs groupes.",
    "question": "Quelle attribution mérite une justification humaine supplémentaire ?",
    "indice": "Le nombre de groupes ne mesure pas directement la sensibilité des droits.",
    "mesure": "groupes attribués par compte",
    "unite": "groupes par compte",
    "reference": 5
  },
  "J108": {
    "mode": "anomalie",
    "objectif": "Repérer un rythme de connexions inhabituel pour un compte applicatif.",
    "contexte": "Une application fictive produit une série de connexions à intervalles réguliers. Les fenêtres sont agrégées pour faire ressortir son rythme courant.",
    "question": "Quelle fréquence d’activité s’écarte des comptes de service comparables ?",
    "indice": "Un traitement par lots peut concentrer des connexions légitimes.",
    "mesure": "connexions observées par heure",
    "unite": "connexions par heure",
    "reference": 24
  },
  "J109": {
    "mode": "classement",
    "objectif": "Calibrer le classement des délais de fermeture observés après une mobilité.",
    "contexte": "Dans un exercice de gestion d’identités fictives, l’équipe a relevé les délais de clôture et documenté les épisodes à revoir.",
    "question": "Quel délai de clôture appelle une revue lors d’une mobilité ?",
    "indice": "Les comptes et leurs sessions ont des cycles de vie distincts.",
    "mesure": "délai de clôture d’une session",
    "unite": "min",
    "reference": 18
  },
  "J110": {
    "mode": "anomalie",
    "objectif": "Détecter les lots dont le nombre de différences de droits paraît atypique.",
    "contexte": "Chaque lot confronte une matrice d’autorisation prévue à des résultats de test synthétiques. Le nombre moyen de divergences est observable.",
    "question": "Quelle campagne mérite une relecture des écarts aux autorisations prévues ?",
    "indice": "Une tentative refusée peut être un succès du contrôle.",
    "mesure": "divergences par campagne",
    "unite": "divergences par campagne",
    "reference": 5
  },
  "J111": {
    "mode": "recherche",
    "objectif": "Trouver la contrainte documentaire correspondant à un champ d’identité.",
    "contexte": "Traçabilité des jetons. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel passage explique pourquoi un jeton récent peut viser un autre service ?",
    "indice": "Cherche le destinataire plutôt que l’heure.",
    "documents": [
      "L’émetteur désigne l’autorité qui a fourni le jeton et doit correspondre à la source prévue.",
      "L’audience désigne le service destinataire auquel le jeton est destiné.",
      "L’expiration fixe l’instant après lequel ce jeton ne fait plus partie de la fenêtre admise."
    ],
    "requete": "audience service destinataire",
    "transfert": "expiration instant fenêtre admise"
  },
  "J112": {
    "mode": "classement",
    "objectif": "Tester si la date d’une revue aide à prioriser les fiches clients d’un service.",
    "contexte": "Les observations indiquent le nombre moyen de jours depuis la dernière revue d’un client fictif. Le jeu contient des exceptions déjà examinées.",
    "question": "Quelle entrée de configuration mérite d’être revue ?",
    "indice": "La dernière modification et la dernière vérification peuvent dater de jours différents.",
    "mesure": "âge de la dernière revue",
    "unite": "jours",
    "reference": 60
  },
  "J113": {
    "mode": "anomalie",
    "objectif": "Choisir un seuil d’écart pour examiner les confirmations multifacteurs lentes.",
    "contexte": "Les fenêtres fictives mesurent le délai entre la demande et la confirmation. Aucune identité ni aucun code d’authentification n’est utilisé.",
    "question": "Quelle confirmation doit être replacée dans le contexte du poste ?",
    "indice": "Une lenteur d’interaction ne suffit pas à caractériser une anomalie d’identité.",
    "mesure": "durée de confirmation",
    "unite": "s",
    "reference": 18
  },
  "J114": {
    "mode": "recherche",
    "objectif": "Choisir la bonne explication pour deux motifs de refus distincts.",
    "contexte": "Relecture des refus OIDC. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quel mot différencie le contrôle de temps du contrôle de destination ?",
    "indice": "Remplace refus par une propriété mesurée.",
    "documents": [
      "Le cas expiration compare la date limite du jeton à l’heure observée par le service.",
      "Le cas audience compare le service destinataire déclaré à celui qui traite la demande.",
      "Le cas rôle consulte les autorisations requises pour l’opération demandée."
    ],
    "requete": "date limite heure observée",
    "transfert": "destinataire déclaré service"
  },
  "J115": {
    "mode": "classement",
    "objectif": "Comparer les votes obtenus sur des lots de temps de validation OIDC.",
    "contexte": "La recette d’un service fictif chronomètre les vérifications d’identité. Le lot réservé conserve aussi la décision de revue de chaque fenêtre.",
    "question": "Quel lot d’échanges doit être examiné lors de la recette ?",
    "indice": "Le temps de validation inclut parfois la récupération des métadonnées.",
    "mesure": "délai de validation",
    "unite": "ms",
    "reference": 85
  },
  "J116": {
    "mode": "recherche",
    "objectif": "Retrouver la preuve utile pour évaluer la gestion d’un terminal.",
    "contexte": "Inventaire des terminaux. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quelle information reste à vérifier après avoir trouvé la fiche pertinente ?",
    "indice": "La date d’observation permet de juger sa fraîcheur.",
    "documents": [
      "La fiche inventaire recense la version déclarée et la dernière synchronisation de l’appareil.",
      "La fiche protection indique l’état observé du chiffrement et du verrouillage.",
      "La fiche révocation consigne la fin d’accès au service après le retrait d’un terminal."
    ],
    "requete": "état chiffrement verrouillage",
    "transfert": "fin accès retrait terminal"
  },
  "J117": {
    "mode": "anomalie",
    "objectif": "Expliquer l’effet de la tolérance sur les synchronisations signalées.",
    "contexte": "Une équipe de gestion de parc compare deux jeux d’essais fictifs sur des terminaux de profils comparables.",
    "question": "Quels relevés méritent de vérifier les hypothèses du comparatif ?",
    "indice": "La fréquence de synchronisation dépend également du rôle du terminal.",
    "mesure": "délai de synchronisation",
    "unite": "min",
    "reference": 16
  },
  "J118": {
    "mode": "classement",
    "objectif": "Classer des durées de prise en compte d’une politique de terminal.",
    "contexte": "Les terminaux d’un parc fictif remontent le délai de synchronisation après l’annonce d’un changement. Certaines mesures longues ont une explication attendue.",
    "question": "Quel délai paraît inhabituel après une modification de politique ?",
    "indice": "Un appareil hors ligne peut appliquer la politique plus tard.",
    "mesure": "temps de prise en compte",
    "unite": "min",
    "reference": 20
  },
  "J119": {
    "mode": "anomalie",
    "objectif": "Repérer une interruption inhabituelle dans les remontées de conformité.",
    "contexte": "Les mesures décrivent l’ancienneté du dernier contrôle de fenêtres comparables. L’équipe a gardé un lot réservé pour estimer les erreurs.",
    "question": "Quelles absences de remontée méritent une vérification humaine ?",
    "indice": "Décider de la conformité exige de consulter l’état effectif.",
    "mesure": "heures depuis le dernier contrôle",
    "unite": "h",
    "reference": 24
  },
  "J120": {
    "mode": "classement",
    "objectif": "Évaluer un tri des dossiers qui méritent une revue dans le bilan MDM.",
    "contexte": "Les données fictives résument la durée moyenne de traitement de lots de dossiers. La revue détaillée demande de connaître leur contexte.",
    "question": "Quels dossiers du bilan final justifient un examen plus détaillé ?",
    "indice": "La difficulté d’un cas peut expliquer un délai inhabituel.",
    "mesure": "durée de traitement des dossiers",
    "unite": "min",
    "reference": 35
  },
  "J121": {
    "mode": "recherche",
    "objectif": "Choisir la définition correspondant au bon niveau de PostgreSQL.",
    "contexte": "Organisation PostgreSQL. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Quelle phrase permet de distinguer organisation des objets et autorisation d’accès ?",
    "indice": "Ajoute le nom de l’objet que tu veux expliquer.",
    "documents": [
      "Une instance PostgreSQL désigne le serveur actif et les ressources qu’il gère.",
      "Un schéma regroupe des objets nommés à l’intérieur d’une base de données.",
      "Un rôle identifie une entité à laquelle peuvent être associés des droits documentés."
    ],
    "requete": "schéma objets nommés dans base",
    "transfert": "rôle entité droits"
  },
  "J122": {
    "mode": "anomalie",
    "objectif": "Tester une tolérance sur le temps de réponse d’une requête témoin.",
    "contexte": "La recette PostgreSQL fictive exécute la même requête sur un contenu stable. Les fenêtres diffèrent notamment par l’état du cache.",
    "question": "Quelle série remet en question la baseline initiale ?",
    "indice": "Une requête rejouée à chaud peut profiter du cache.",
    "mesure": "durée d’une requête témoin",
    "unite": "ms",
    "reference": 35
  },
  "J123": {
    "mode": "anomalie",
    "objectif": "Expliquer une alerte sur les écritures du journal PostgreSQL.",
    "contexte": "Une sonde fictive agrège les délais d’écriture sur le support du journal. Certaines fenêtres normales sont plus sollicitées que les autres.",
    "question": "Quelles écritures doivent être regardées avant de revoir le stockage ?",
    "indice": "Le journal peut être sollicité par d’autres tâches au même instant.",
    "mesure": "temps d’écriture du journal",
    "unite": "ms",
    "reference": 12
  },
  "J124": {
    "mode": "recherche",
    "objectif": "Retrouver la source adaptée pour relire un refus de connexion fictif.",
    "contexte": "Diagnostic de connexion PostgreSQL. Le dossier fictif de l’équipe comporte trois passages. Retrouve la source qui répond à la demande et cite les mots qui la rendent pertinente.",
    "question": "Qu’est-ce qui, dans les passages retrouvés, est une observation plutôt qu’une attente ?",
    "indice": "Recherche d’abord le fait à dater puis l’exigence à comparer.",
    "documents": [
      "La fiche certificat décrit le nom du serveur attendu et la période de validité déclarée.",
      "La fiche accès décrit les règles prévues pour un client et une base dans la configuration.",
      "Le journal du service consigne l’heure de tentative et le motif observé pendant la recette."
    ],
    "requete": "nom du serveur période validité certificat",
    "transfert": "heure tentative motif observé"
  },
  "J125": {
    "mode": "classement",
    "objectif": "Évaluer les erreurs d’un tri de campagnes de recette PostgreSQL.",
    "contexte": "Le corpus numérique décrit la durée de tests de connexion et de configuration déjà réalisés sur un serveur fictif. La revue métier a annoté chaque campagne.",
    "question": "Quel lot de vérifications s’écarte du comportement appris ?",
    "indice": "Une durée correcte ne prouve pas qu’un contrôle de chiffrement a réussi.",
    "mesure": "durée des vérifications",
    "unite": "s",
    "reference": 56
  }
});
