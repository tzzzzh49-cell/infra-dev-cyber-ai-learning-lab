Object.assign(window.ATELIERS, {
  "J126": {
    "mode": "classement",
    "objectif": "Repérer les tables dont la documentation des données sensibles mérite une relecture.",
    "contexte": "Un catalogue fictif est relu avant sa livraison. La supervision compte les colonnes dont la description est incomplète pour chaque table. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Deux tables avec un nombre voisin de colonnes à documenter obtiennent-elles toujours le même vote ?",
    "indice": "Regarde les exemples étiquetés autour de chaque valeur. Le compteur ne révèle pas le contenu d’une colonne.",
    "mesure": "Colonnes restant à documenter",
    "unite": "colonnes",
    "reference": 12
  },
  "J127": {
    "mode": "anomalie",
    "objectif": "Repérer une répétition de migration d’une durée inhabituelle.",
    "contexte": "Les durées proviennent de répétitions sur des copies de bases de taille comparable.",
    "question": "Quelle durée examinerais-tu si la marge de tolérance change ?",
    "indice": "Pars d’une durée ordinaire du lot. Une migration longue peut correspondre à un traitement prévu.",
    "mesure": "Durée de répétition",
    "unite": "s",
    "reference": 36
  },
  "J128": {
    "mode": "recherche",
    "objectif": "Retrouver la portée d’un rôle dans une matrice d’accès.",
    "contexte": "Une personne relit la notice fictive d’une petite base de données.",
    "question": "Quelle phrase du premier résultat répond à « lecture consulter rapports » ? Vérifie ce qu’il reste à justifier.",
    "indice": "Essaie de retirer « lecture » de ta recherche. Compare le classement et le sens des passages.",
    "documents": [
      "Le propriétaire du schéma relit les changements de structure et consigne sa décision.",
      "Le rôle lecture peut consulter les rapports validés. Sa fiche précise les données visibles.",
      "Le rôle sauvegarde produit les archives nécessaires pour restaurer une copie isolée."
    ],
    "requete": "lecture consulter rapports",
    "transfert": "sauvegarde archives restaurer"
  },
  "J129": {
    "mode": "classement",
    "objectif": "Distinguer une série habituelle de refus d’accès d’une série à relire.",
    "contexte": "Un audit livre des compteurs fictifs sur des lots de même taille. Certains lots contiennent les contrôles de refus prévus par la matrice des droits. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Parmi les deux essais, lequel t’incite le plus à relire la matrice avant de qualifier un refus ?",
    "indice": "Les voisins donnent un vote sur le lot. Un refus prévu est un contrôle qui fonctionne.",
    "mesure": "Refus attendus ou inattendus par lot",
    "unite": "refus",
    "reference": 14
  },
  "J130": {
    "mode": "recherche",
    "objectif": "Retrouver la preuve utile au contrôle d’une migration.",
    "contexte": "Un dossier de recette fictif contient trois extraits produits à des moments différents.",
    "question": "Comment montrerais-tu que le passage classé pour « base neuve historique migrations » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "La matrice des droits associe chaque rôle aux opérations autorisées et refusées.",
      "Le compte rendu éditorial indique la date de relecture et les questions ouvertes.",
      "La recette sur base neuve relit l’historique des migrations et compare la structure finale au schéma attendu."
    ],
    "requete": "base neuve historique migrations",
    "transfert": "matrice droits rôles"
  },
  "J131": {
    "mode": "anomalie",
    "objectif": "Comparer l’ancienneté d’une transaction à une référence apprise.",
    "contexte": "Le tableau résume des transactions répétées au cours d’une même tâche de reporting.",
    "question": "Quelle transaction change de statut quand tu élargis la tolérance ?",
    "indice": "Compare son ancienneté à celles de référence. Une lecture longue peut être habituelle pendant le reporting.",
    "mesure": "Ancienneté d’une transaction",
    "unite": "s",
    "reference": 32
  },
  "J132": {
    "mode": "classement",
    "objectif": "Identifier une attente de transaction à examiner en priorité.",
    "contexte": "Deux sessions fictives travaillent sur un lot comparable et produisent des durées d’attente.",
    "question": "Quelle durée se situe entre des exemples aux avis différents ?",
    "indice": "Compare les durées voisines. Elles décrivent l’attente, sans dire quelle session a commencé la première.",
    "mesure": "Attente avant validation",
    "unite": "ms",
    "reference": 140
  },
  "J133": {
    "mode": "anomalie",
    "objectif": "Détecter un relevé inhabituel après l’entretien d’une table.",
    "contexte": "Les échantillons proviennent de pages comparables prises après l’entretien quotidien d’une table fictive. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quels relevés conserverais-tu pour vérifier l’effet de l’entretien ?",
    "indice": "Repère la valeur la plus éloignée des relevés habituels. Un lot récent de mises à jour peut expliquer un écart.",
    "mesure": "Lignes mortes par page échantillonnée",
    "unite": "lignes",
    "reference": 18
  },
  "J134": {
    "mode": "recherche",
    "objectif": "Choisir le passage qui distingue une transaction bloquée de son bloqueur.",
    "contexte": "Les notes DBA séparent l’attente constatée et la relation entre les sessions.",
    "question": "Comment montrerais-tu que le passage classé pour « relation bloqueur détenteur » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "La fréquence de sauvegarde détermine la période couverte par les archives.",
      "La relation de verrou indique le bloqueur détenteur de la ressource et le moment de sa prise.",
      "La session bloquée cumule une attente mesurée depuis sa demande de ressource."
    ],
    "requete": "relation bloqueur détenteur",
    "transfert": "session bloquée attente"
  },
  "J135": {
    "mode": "classement",
    "objectif": "Prioriser les mesures de croissance qui demandent un contrôle de capacité.",
    "contexte": "Des bilans de capacité synthétiques indiquent combien de mégaoctets se sont ajoutés en une journée.",
    "question": "Pour quel nouveau bilan vérifierais-tu aussi l’espace restant ?",
    "indice": "Cherche les bilans proches. Une même croissance a des conséquences différentes sur un petit et sur un grand volume.",
    "mesure": "Croissance quotidienne du volume",
    "unite": "Mo",
    "reference": 180
  },
  "J136": {
    "mode": "anomalie",
    "objectif": "Repérer une estimation du planificateur qui s’écarte des observations habituelles.",
    "contexte": "Les requêtes étudiées ont une estimation strictement positive. Un rapport supérieur à un traduit une sous-estimation.",
    "question": "Quelle sous-estimation demeure visible dans les deux réglages ?",
    "indice": "Compare le rapport à la référence apprise. Il indique une erreur relative, sans donner la taille de la table.",
    "mesure": "Rapport lignes réelles sur lignes estimées",
    "unite": "fois",
    "reference": 2
  },
  "J137": {
    "mode": "classement",
    "objectif": "Trier des requêtes à examiner à partir de leur durée moyenne.",
    "contexte": "Chaque ligne regroupe des appels du même type issus d’un jeu PostgreSQL fictif.",
    "question": "Quelle requête proche de la frontière vérifierais-tu avant d’optimiser ?",
    "indice": "Compare son vote aux voisins. Cherche ensuite le nombre d’appels pour estimer le coût total.",
    "mesure": "Durée moyenne par appel",
    "unite": "ms",
    "reference": 84
  },
  "J138": {
    "mode": "anomalie",
    "objectif": "Détecter une dérive de latence par rapport à une série de référence.",
    "contexte": "Les mesures ordinaires correspondent à la même famille de requêtes et à une fenêtre calme.",
    "question": "Quel changement de tolérance ferait apparaître une file de vérification trop longue ?",
    "indice": "Compte les relevés signalés dans chaque essai. Une référence calme peut mal représenter les heures de pointe.",
    "mesure": "Durée médiane d’une requête",
    "unite": "ms",
    "reference": 95
  },
  "J139": {
    "mode": "classement",
    "objectif": "Repérer une régression possible de lecture après un changement d’index.",
    "contexte": "Les mesures fictives correspondent à une lecture répétée sur des données de même volume après changement d’index.",
    "question": "Quel résultat vérifierais-tu sur une nouvelle copie avant de conclure à une régression ?",
    "indice": "Un vote reflète la ressemblance avec les anciennes lectures. Il ne révèle pas l’index réellement choisi.",
    "mesure": "Durée d’une lecture de contrôle",
    "unite": "ms",
    "reference": 48
  },
  "J140": {
    "mode": "recherche",
    "objectif": "Retrouver la preuve qui justifie un compromis sur un index.",
    "contexte": "Une revue fictive doit expliquer le gain et le coût associés à un changement.",
    "question": "Quelle phrase du premier résultat répond à « coût écriture index » ? Vérifie ce qu’il reste à justifier.",
    "indice": "Essaie de retirer « coût » de ta recherche. Compare le classement et le sens des passages.",
    "documents": [
      "La mesure de lecture conserve le plan et le délai des requêtes échantillonnées.",
      "Le coût d’écriture d’un index est comparé sur un lot identique d’insertions ; la mesure retient le temps total.",
      "La fiche de rollback identifie l’état précédent et le contrôle de lecture à rejouer après le retour."
    ],
    "requete": "coût écriture index",
    "transfert": "rollback état précédent"
  },
  "J141": {
    "mode": "recherche",
    "objectif": "Sélectionner le bon premier indice dans des notes de diagnostic DBA.",
    "contexte": "Une équipe de test a documenté trois symptômes à orienter vers une observation.",
    "question": "Si tu reformules « attente verrou session », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "Une attente de verrou oriente la lecture vers la relation entre la session en attente et la session détentrice.",
      "Une alerte de capacité oriente la lecture vers l’espace disponible sur le volume et son évolution.",
      "Une réponse lente après un chargement invite à comparer le plan et l’estimation des lignes."
    ],
    "requete": "attente verrou session",
    "transfert": "capacité espace volume"
  },
  "J142": {
    "mode": "anomalie",
    "objectif": "Détecter une attente de verrou atypique dans une série de diagnostics.",
    "contexte": "On observe des attentes agrégées pendant une tâche de même nature sur plusieurs bases de test.",
    "question": "À partir de quels relevés demanderais-tu une observation détaillée du blocage ?",
    "indice": "Compare les écarts à la référence. Une attente longue donne une piste, pas le nom de la session bloquante.",
    "mesure": "Durée d’attente du verrou",
    "unite": "s",
    "reference": 15
  },
  "J143": {
    "mode": "classement",
    "objectif": "Prioriser des périodes présentant une file de connexions inhabituelle.",
    "contexte": "Plusieurs périodes de même durée résument les demandes restées en attente d’une connexion à la base. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quelle période nécessiterait de consulter le pool même si le classement paraît rassurant ?",
    "indice": "Cherche un vote partagé. Le relevé compte les demandes qui attendent, et non les sessions déjà ouvertes.",
    "mesure": "Demandes en attente du pool",
    "unite": "demandes",
    "reference": 26
  },
  "J144": {
    "mode": "anomalie",
    "objectif": "Détecter une pointe de production de WAL qui mérite un contrôle du disque.",
    "contexte": "Les points représentent la quantité de journal produite sur une minute par une base fictive.",
    "question": "Quel volume qualifié d’atypique pourrait aussi correspondre à un lot normal ?",
    "indice": "Compare les deux marges et rappelle que croissance du WAL et place disponible sont deux mesures distinctes.",
    "mesure": "WAL produit par minute",
    "unite": "Mo/min",
    "reference": 62
  },
  "J145": {
    "mode": "recherche",
    "objectif": "Associer un symptôme DBA au bon extrait de procédure.",
    "contexte": "Une revue de rétablissement rassemble des extraits de runbooks proches.",
    "question": "Si tu reformules « reprise connexions pool », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "La fiche de croissance du journal WAL compare le débit produit à la place disponible et à l’horizon de rétention.",
      "Le suivi de contention recherche les sessions en attente et l’ancienneté du verrou.",
      "Après la reprise des connexions, la fiche du pool demande de mesurer à nouveau le temps d’obtention d’une connexion."
    ],
    "requete": "reprise connexions pool",
    "transfert": "croissance journal WAL"
  },
  "J146": {
    "mode": "anomalie",
    "objectif": "Repérer un délai de rejeu inhabituel sur un serveur secondaire.",
    "contexte": "Chaque fenêtre comprend une écriture témoin ; le délai mesure le temps avant sa visibilité sur le secondaire.",
    "question": "Quel relevé justifie une seconde mesure plutôt qu’une décision immédiate ?",
    "indice": "Repère les points près de la limite. Un retard bref peut disparaître au relevé suivant.",
    "mesure": "Délai de rejeu",
    "unite": "s",
    "reference": 8
  },
  "J147": {
    "mode": "recherche",
    "objectif": "Retrouver les preuves d’une configuration de réplication conforme.",
    "contexte": "Le dossier fictif du primaire décrit une identité dédiée, une voie réseau et une mesure.",
    "question": "Quel résultat pour « rôle dédié identité » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « rôle » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "Le registre du rôle dédié lie l’identité déclarée au service de réplication et à sa revue de droits.",
      "La fiche du chemin réseau autorisé précise origine logique, destination logique et propriétaire de la liaison.",
      "Le relevé de volume indique la quantité de journal à conserver pour la période planifiée."
    ],
    "requete": "rôle dédié identité",
    "transfert": "chemin réseau autorisé"
  },
  "J148": {
    "mode": "classement",
    "objectif": "Repérer des files de rejeu à examiner pendant l’initialisation d’un secondaire.",
    "contexte": "Des relevés fictifs mesurent la différence de volume entre journaux reçus et journaux rejoués.",
    "question": "Quel volume est ambigu à lui seul pour décider que le secondaire fonctionne mal ?",
    "indice": "Un vote sur un volume ne décrit pas l’évolution de la file. Observe les voisins avant de demander une série temporelle.",
    "mesure": "Volume reçu restant à rejouer",
    "unite": "Mo",
    "reference": 72
  },
  "J149": {
    "mode": "anomalie",
    "objectif": "Identifier un rattrapage de réplication plus lent que la référence.",
    "contexte": "Les durées décrivent le retour à l’équilibre après de courtes interruptions similaires dans un historique fictif.",
    "question": "Quel rattrapage garde son caractère inhabituel dans les deux essais ?",
    "indice": "Compare le point à la durée habituelle. Le volume à rejouer serait une vérification complémentaire.",
    "mesure": "Durée de rattrapage",
    "unite": "s",
    "reference": 110
  },
  "J150": {
    "mode": "recherche",
    "objectif": "Sélectionner les observations nécessaires à une revue de bascule.",
    "contexte": "Des extraits fictifs de chronologie décrivent le rôle courant et les données reçues.",
    "question": "Comment montrerais-tu que le passage classé pour « primaire actif écritures » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "La fiche de rôle vérifie qu’un seul primaire actif reçoit les écritures et relève l’heure d’observation.",
      "La fiche du secondaire relève la position de rejeu et le retard sur un repère commun.",
      "Le journal du changement consigne qui a proposé la revue de fin de fenêtre."
    ],
    "requete": "primaire actif écritures",
    "transfert": "secondaire rejeu retard"
  },
  "J151": {
    "mode": "recherche",
    "objectif": "Distinguer couverture d’une archive et vérification de restauration.",
    "contexte": "Une équipe choisit la bonne source pour évaluer un export fictif.",
    "question": "Quel résultat pour « portée objets exportés » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « portée » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "La recette de restauration confirme que la copie est lisible en interrogeant les données attendues.",
      "La fiche de conservation indique la durée de garde et la date de la prochaine revue.",
      "La portée décrit la liste des objets exportés et les schémas inclus dans le dossier du lot."
    ],
    "requete": "portée objets exportés",
    "transfert": "recette restauration lisible"
  },
  "J152": {
    "mode": "anomalie",
    "objectif": "Détecter une archive dont la taille mérite une vérification supplémentaire.",
    "contexte": "Les archives sont issues d’inventaires synthétiques de taille comparable et du même format d’export.",
    "question": "Quelle archive relirais-tu même si sa taille est proche de la référence ?",
    "indice": "La taille sert à orienter une vérification. La somme de contrôle apporte une information différente.",
    "mesure": "Taille d’une archive du même lot",
    "unite": "Mo",
    "reference": 210
  },
  "J153": {
    "mode": "classement",
    "objectif": "Classer les restaurations par besoin de vérification de leur durée.",
    "contexte": "Chaque ligne reprend une restauration fictive d’un lot comparable vers une base isolée.",
    "question": "Quelle durée vérifierais-tu avant d’annoncer un retour en service ?",
    "indice": "Compare les cas voisins. Un temps court ne garantit pas la présence des tables attendues.",
    "mesure": "Durée d’une restauration",
    "unite": "min",
    "reference": 24
  },
  "J154": {
    "mode": "anomalie",
    "objectif": "Identifier une vérification de restauration avec un volume de divergences inhabituel.",
    "contexte": "Un échantillon de même taille est comparé à la référence d’avant restauration pour différents lots fictifs. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quelle différence entre les deux essais te ferait élargir le contrôle à d’autres données ?",
    "indice": "Observe le nombre de divergences. Même un petit écart peut concerner un champ important.",
    "mesure": "Cellules en écart dans le contrôle",
    "unite": "cellules",
    "reference": 16
  },
  "J155": {
    "mode": "recherche",
    "objectif": "Retrouver deux preuves complémentaires après une restauration.",
    "contexte": "Un exercice rapproche une recette applicative et une mesure de reprise.",
    "question": "Quel résultat pour « RTO durée reprise » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « RTO » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "La fiche de recherche vectorielle décrit le classement de documents par proximité entre représentations.",
      "Le contrôle RTO compare la durée de reprise au délai maximal prévu pour le service.",
      "Le contrôle des données compare les réponses API aux exemples attendus de la version restaurée."
    ],
    "requete": "RTO durée reprise",
    "transfert": "données réponses API"
  },
  "J156": {
    "mode": "recherche",
    "objectif": "Retrouver la définition d’idempotence dans une documentation de rôles.",
    "contexte": "Un petit corpus présente trois notions souvent voisines dans un texte d’automatisation.",
    "question": "Quelle phrase du premier résultat répond à « idempotence deuxième passage » ? Vérifie ce qu’il reste à justifier.",
    "indice": "Essaie de retirer « idempotence » de ta recherche. Compare le classement et le sens des passages.",
    "documents": [
      "L’idempotence se vérifie après un deuxième passage : la cible déjà conforme reste stable.",
      "L’inventaire regroupe les hôtes en groupes auxquels s’appliquent des paramètres communs.",
      "Une tâche associe une opération déclarée à des paramètres et produit un compte rendu."
    ],
    "requete": "idempotence deuxième passage",
    "transfert": "inventaire groupes hôtes"
  },
  "J157": {
    "mode": "classement",
    "objectif": "Classer les attentes de connexion d’un inventaire pédagogique.",
    "contexte": "Les groupes lab et préproduction ont ici des relevés anonymes de temps de réponse sur un même réseau simulé.",
    "question": "Quel délai classé à examiner comparerais-tu aussi à son groupe d’origine ?",
    "indice": "Les voisins utilisent la durée. L’appartenance au groupe reste un contexte à vérifier.",
    "mesure": "Délai de réponse de l’inventaire",
    "unite": "ms",
    "reference": 75
  },
  "J158": {
    "mode": "anomalie",
    "objectif": "Repérer un relevé de collecte dont la taille change anormalement.",
    "contexte": "Le même collecteur en lecture seule produit des rapports sur des machines fictives de même famille.",
    "question": "À quel réglage remarques-tu mieux un rapport exceptionnel ?",
    "indice": "Compare les tailles au centre de la référence. Un nouveau lot de données peut expliquer une différence.",
    "mesure": "Volume d’un rapport d’inventaire",
    "unite": "Ko",
    "reference": 128
  },
  "J159": {
    "mode": "recherche",
    "objectif": "Distinguer une source de paramètre manquante d’une source de connectivité.",
    "contexte": "Des fiches fictives d’assistance décrivent trois observations possibles.",
    "question": "Quel résultat pour « variable manquante paramètre » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « variable » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "Une variable manquante signale un paramètre absent avant l’application du rôle ; lire la source de configuration.",
      "Un hôte inaccessible signale une liaison non établie ; relire le relevé de connectivité du groupe.",
      "Un rapport vide signale que le collecteur n’a enregistré aucun résultat pour ce lot."
    ],
    "requete": "variable manquante paramètre",
    "transfert": "hôte inaccessible liaison"
  },
  "J160": {
    "mode": "classement",
    "objectif": "Repérer les simulations de playbook à inspecter avant validation.",
    "contexte": "Les rapports fictifs résument des simulations faites sur des groupes de taille comparable. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel rapport parmi les cas incertains lirais-tu en premier ?",
    "indice": "Consulte les voisins. Le nombre de changements ne dit rien des tâches concernées.",
    "mesure": "Modifications prévues par simulation",
    "unite": "changements",
    "reference": 18
  },
  "J161": {
    "mode": "recherche",
    "objectif": "Retrouver le contrat d’entrée ou de sortie d’un rôle.",
    "contexte": "Le corpus fictif décrit comment deux équipes se transmettent un rôle maintenable.",
    "question": "Si tu reformules « entrée paramètres requis », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "Le propriétaire de maintenance relit les demandes de changement et assure le suivi des versions.",
      "L’entrée décrit les paramètres requis par le rôle et la signification de chacun.",
      "La sortie décrit le résultat attendu et le contrôle qui permet à l’équipe suivante de le constater."
    ],
    "requete": "entrée paramètres requis",
    "transfert": "sortie résultat attendu"
  },
  "J162": {
    "mode": "anomalie",
    "objectif": "Repérer un volume de journaux inhabituel après actualisation d’un rôle Linux.",
    "contexte": "Le rôle de base a été appliqué à des machines de test fictives et leur bruit habituel a été échantillonné. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quelle alerte demanderait de lire un extrait avant de conclure à un défaut ?",
    "indice": "Un comptage élevé peut suivre une activité normale. Compare-le au centre du lot de référence.",
    "mesure": "Lignes de journal par minute",
    "unite": "lignes/min",
    "reference": 180
  },
  "J163": {
    "mode": "classement",
    "objectif": "Repérer les séries de rechargements de services méritant une revue.",
    "contexte": "Les compteurs portent sur des lots fictifs d’hôtes auxquels des rôles de configuration ont été appliqués. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Pourquoi deux lots presque identiques en nombre de rechargements peuvent-ils être classés différemment ?",
    "indice": "Regarde les étiquettes des cas voisins. Un rechargement attendu n’est pas une panne.",
    "mesure": "Rechargements par lot",
    "unite": "rechargements",
    "reference": 12
  },
  "J164": {
    "mode": "anomalie",
    "objectif": "Repérer une deuxième exécution dont le nombre de changements reste inhabituel.",
    "contexte": "Des relances sur des lots de machines semblables ont été mesurées après des interruptions fictives. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel écart vérifierais-tu avant de conclure à un problème de convergence ?",
    "indice": "Compare aux autres relances et rappelle qu’une reprise après interruption peut finir un travail attendu.",
    "mesure": "Changements à la deuxième exécution",
    "unite": "changements",
    "reference": 5
  },
  "J165": {
    "mode": "recherche",
    "objectif": "Retrouver la preuve de convergence et la procédure de retour adaptée.",
    "contexte": "Le cahier de recette contient deux mesures et une note de contexte.",
    "question": "Si tu reformules « deuxième passage convergence », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "La convergence se vérifie au deuxième passage en comparant les changements restants à l’état déjà atteint.",
      "La fiche de retour précise la configuration précédente, la cible isolée et la vérification à effectuer.",
      "L’inventaire situe la version et le groupe des machines fictives ayant produit les rapports."
    ],
    "requete": "deuxième passage convergence",
    "transfert": "retour configuration précédente"
  },
  "J166": {
    "mode": "recherche",
    "objectif": "Distinguer qui peut consulter un paramètre ou une référence de secret.",
    "contexte": "Un inventaire fictif contient des catégories et des descriptions exclusivement publiques.",
    "question": "Comment montrerais-tu que le passage classé pour « paramètre public version » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "Une référence de secret identifie le stockage protégé chargé de fournir la valeur à l’exécution.",
      "Une donnée générée dépend du résultat d’une tâche et sa durée de vie est documentée.",
      "Un paramètre public donne la version ou le nom logique du service à configurer."
    ],
    "requete": "paramètre public version",
    "transfert": "référence secret stockage"
  },
  "J167": {
    "mode": "classement",
    "objectif": "Identifier un lot de vérifications de dépendances potentiellement incomplet.",
    "contexte": "Le déploiement fictif d’un client de base de données et de son environnement produit un rapport agrégé par lot. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel lot justifierait de relire le détail des dépendances après le vote ?",
    "indice": "Les voisins dépendent du nombre d’écarts. Un seul écart sur une dépendance critique peut être décisif.",
    "mesure": "Contrôles de compatibilité en écart",
    "unite": "contrôles",
    "reference": 7
  },
  "J168": {
    "mode": "anomalie",
    "objectif": "Détecter une interruption possible de remontée des mesures d’un agent.",
    "contexte": "Les remontées de supervision fictives ont normalement le même rythme pour ce groupe d’agents.",
    "question": "Quel intervalle reste préoccupant après avoir modifié la tolérance ?",
    "indice": "Compare l’intervalle à la cadence de référence. Un délai de réception ne désigne pas encore la cause.",
    "mesure": "Intervalle entre remontées",
    "unite": "s",
    "reference": 30
  },
  "J169": {
    "mode": "recherche",
    "objectif": "Choisir la preuve permettant de vérifier une permission ou l’état d’un service.",
    "contexte": "La revue s’appuie sur des extraits de contrôles, sans valeur d’identification.",
    "question": "Si tu reformules « permission propriétaire fichier », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "La fiche état du service indique s’il a démarré et si la vérification fonctionnelle a répondu.",
      "La fiche de référence protégée indique si la donnée requise a été mise à disposition du rôle.",
      "La fiche permission compare le propriétaire du fichier et le périmètre de lecture à la politique attendue."
    ],
    "requete": "permission propriétaire fichier",
    "transfert": "état service démarré"
  },
  "J170": {
    "mode": "classement",
    "objectif": "Repérer les rotations d’identifiants à revoir dans un suivi fictif.",
    "contexte": "Le tableau contient uniquement des délais après rotation, relevés dans des rapports de test anonymes.",
    "question": "Quel délai amènerait à vérifier une rotation même si le vote paraît plutôt rassurant ?",
    "indice": "Consulte les voisins ; le temps écoulé ne prouve pas qu’un contrôle de rotation a réussi.",
    "mesure": "Temps depuis la dernière vérification",
    "unite": "min",
    "reference": 120
  },
  "J171": {
    "mode": "anomalie",
    "objectif": "Repérer une dérive possible par comparaison à un état habituel.",
    "contexte": "Les comparaisons portent sur des lots d’hôtes fictifs de même taille, avant et après une fenêtre de changement. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel écart demanderait de vérifier le calendrier avant de le déclarer anormal ?",
    "indice": "Repère les écarts proches de la marge. Un changement planifié peut expliquer une déviation.",
    "mesure": "Attributs différents par lot",
    "unite": "attributs",
    "reference": 12
  },
  "J172": {
    "mode": "classement",
    "objectif": "Trier les rapports d’assertions à relire après configuration.",
    "contexte": "Des contrôles après configuration ont été regroupés en lots de même taille et étiquetés lors d’une revue fictive. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "À quel point es-tu prêt à suivre un vote partagé pour décider du prochain rapport à lire ?",
    "indice": "Compare les cas proches. Une assertion très importante peut être la seule à échouer.",
    "mesure": "Assertions en échec par lot",
    "unite": "assertions",
    "reference": 8
  },
  "J173": {
    "mode": "recherche",
    "objectif": "Retrouver l’information durable dans un rapport de conformité.",
    "contexte": "Un même lot fictif fournit des observations structurées et un document de synthèse.",
    "question": "Si tu reformules « JSON champ identifiant », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "La fiche d’inventaire précise le groupe et le périmètre des machines observées.",
      "Le rapport JSON conserve un champ identifiant et des observations structurées stables entre deux collectes.",
      "Le rapport Markdown donne un résumé humain de l’écart et de la prochaine vérification."
    ],
    "requete": "JSON champ identifiant",
    "transfert": "Markdown résumé humain"
  },
  "J174": {
    "mode": "anomalie",
    "objectif": "Repérer une différence persistante dans des relevés de conformité.",
    "contexte": "Chaque mesure compte les différences encore visibles après le contrôle d’un lot fictif. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel lot examinerais-tu pour distinguer une dérive persistante d’un changement prévu ?",
    "indice": "La distance à la référence guide le tri. Le rapport du changement prévu doit ensuite être consulté.",
    "mesure": "Écarts encore visibles au contrôle",
    "unite": "écarts",
    "reference": 9
  },
  "J175": {
    "mode": "recherche",
    "objectif": "Retrouver l’extrait qui atteste la répétabilité d’une configuration.",
    "contexte": "Un dossier de suivi réunit deux exécutions, leurs repères et une annexe documentaire.",
    "question": "Quel résultat pour « comparaison deux exécutions » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « comparaison » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "L’index des preuves relie chaque référence à un cas de test, une version et une date.",
      "Le glossaire explique les noms des groupes logiques et les abréviations des équipes.",
      "La comparaison des deux exécutions confirme si le second passage entraîne encore un changement."
    ],
    "requete": "comparaison deux exécutions",
    "transfert": "index preuves référence"
  },
  "J176": {
    "mode": "recherche",
    "objectif": "Choisir la justification d’un critère d’arrêt avant une mise à jour.",
    "contexte": "Les extraits d’un bulletin fictif ont été préparés pour la revue d’un canari.",
    "question": "Quelle phrase du premier résultat répond à « critère arrêt régression » ? Vérifie ce qu’il reste à justifier.",
    "indice": "Essaie de retirer « critère » de ta recherche. Compare le classement et le sens des passages.",
    "documents": [
      "La fiche d’actif indique le propriétaire, le périmètre et les usages essentiels du composant.",
      "Le critère d’arrêt établit quelle régression fonctionnelle déclenche la revue humaine du lot témoin.",
      "La fenêtre de changement inclut la disponibilité de l’équipe pour observer le service et décider du retour."
    ],
    "requete": "critère arrêt régression",
    "transfert": "fenêtre disponibilité équipe"
  },
  "J177": {
    "mode": "anomalie",
    "objectif": "Repérer un point de référence de canari atypique avant une mise à jour.",
    "contexte": "Les mesures fictives ont été recueillies avant changement sur un service témoin, à charge comparable.",
    "question": "Quelle mesure de référence vérifierais-tu avant de comparer l’après à l’avant ?",
    "indice": "Une référence atypique fausse la comparaison. Observe si elle se détache dans les deux essais.",
    "mesure": "Temps de réponse avant intervention",
    "unite": "ms",
    "reference": 60
  },
  "J178": {
    "mode": "classement",
    "objectif": "Trier les contrôles de santé après une mise à jour du canari.",
    "contexte": "Un même parcours de santé a été rejoué après de petites mises à jour fictives.",
    "question": "Quel cas justifierait de demander un contrôle fonctionnel complémentaire ?",
    "indice": "La ressemblance porte sur la durée. Un résultat rapide peut cacher une réponse incomplète.",
    "mesure": "Durée du contrôle de santé",
    "unite": "ms",
    "reference": 150
  },
  "J179": {
    "mode": "recherche",
    "objectif": "Associer une dégradation observée à la bonne étape de récupération.",
    "contexte": "Trois notes décrivent la décision, la vérification et le bilan d’un retour à la version précédente.",
    "question": "Quel résultat pour « rollback version précédente » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « rollback » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "Le bilan de changement consigne la chronologie, les personnes présentes et les questions ouvertes.",
      "La note de rollback référence la version précédente déjà qualifiée sur la cible témoin.",
      "Le contrôle après retour observe la santé du service et rejoue la recette fonctionnelle prévue."
    ],
    "requete": "rollback version précédente",
    "transfert": "contrôle après retour santé"
  },
  "J180": {
    "mode": "classement",
    "objectif": "Repérer les lots de déploiement qui demandent une décision humaine.",
    "contexte": "Chaque lot fictif possède un bilan de surveillance après la mise à jour témoin. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel vote te ferait suspendre ton jugement et consulter les critères du changement ?",
    "indice": "Compare les voisins. Une alerte isolée sur un service essentiel mérite une vérification distincte.",
    "mesure": "Alertes après canari par lot",
    "unite": "alertes",
    "reference": 9
  },
  "J181": {
    "mode": "anomalie",
    "objectif": "Détecter une durée de contrôle continu inhabituelle.",
    "contexte": "Les durées fictives proviennent de vérifications semblables faites sur une même classe de machine.",
    "question": "Quel résultat inattendu pourrait également provenir de l’environnement ?",
    "indice": "Regarde la durée de référence. Une machine occupée concurrence les mêmes ressources que la vérification.",
    "mesure": "Durée de la vérification rapide",
    "unite": "s",
    "reference": 73
  },
  "J182": {
    "mode": "classement",
    "objectif": "Repérer les lots de diagnostics de qualité qui méritent une lecture manuelle.",
    "contexte": "Des vérificateurs de style et de tests ont produit des lots fictifs de messages déjà relus pour l’apprentissage. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Un lot de petite taille est-il nécessairement sans importance selon tes observations ?",
    "indice": "Compare les étiquettes voisines et distingue quantité de messages et gravité d’une erreur.",
    "mesure": "Diagnostics émis par lot",
    "unite": "messages",
    "reference": 25
  },
  "J183": {
    "mode": "recherche",
    "objectif": "Retrouver la règle de revue d’une alerte de sécurité dans la CI.",
    "contexte": "Les extraits décrivent uniquement des procédures défensives sur des résultats fictifs.",
    "question": "Quel résultat pour « exception échéance propriétaire » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « exception » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "Une exception documentée contient une échéance, un propriétaire et le périmètre qu’il a examiné.",
      "Une alerte est rattachée à une empreinte et à un fichier avant sa revue pour éviter les doublons.",
      "La durée totale du pipeline sert à organiser le retour aux développeurs."
    ],
    "requete": "exception échéance propriétaire",
    "transfert": "alerte empreinte fichier"
  },
  "J184": {
    "mode": "anomalie",
    "objectif": "Repérer une série de contrôles en échec inhabituelle dans les rapports de CI.",
    "contexte": "Les rapports sont fictifs et regroupent des exécutions de tests sur la même quantité de changements. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quelle variation de tolérance ferait passer un lot d’une catégorie à l’autre ?",
    "indice": "Recherche le lot proche de la limite. La sortie d’un seul test reste à interpréter.",
    "mesure": "Contrôles échoués sur un lot",
    "unite": "échecs",
    "reference": 6
  },
  "J185": {
    "mode": "recherche",
    "objectif": "Comparer les critères d’une décision de gestion des environnements.",
    "contexte": "Un dossier d’architecture rassemble des extraits sur l’état déclaré, l’initialisation et le coût.",
    "question": "Si tu reformules « état déclaré dérive », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "Le bilan budgétaire compare les charges de maintenance aux moyens de l’équipe.",
      "Une décision fondée sur l’état déclaré doit expliciter la détection de dérive et le coût de maintenance.",
      "La voie d’initialisation couvre le premier démarrage, avec une recette de reconstitution de la machine."
    ],
    "requete": "état déclaré dérive",
    "transfert": "initialisation premier démarrage"
  },
  "J186": {
    "mode": "recherche",
    "objectif": "Trouver le contrat qui explique une réponse HTTP dans le périmètre prévu.",
    "contexte": "Un service fictif documente les frontières entre appels publics et données réservées.",
    "question": "Comment montrerais-tu que le passage classé pour « frontière données autorisées » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "La frontière de confiance définit les données autorisées à entrer et à sortir de chaque composant.",
      "Le contrat de statut HTTP relie une réponse observable à sa signification dans l’interface.",
      "La fiche de capacité indique le volume d’appels prévu sur une période représentative."
    ],
    "requete": "frontière données autorisées",
    "transfert": "statut HTTP signification"
  },
  "J187": {
    "mode": "anomalie",
    "objectif": "Repérer une réponse de santé dont la taille mérite une revue.",
    "contexte": "Les réponses fictives d’un point de santé minimal contiennent d’habitude très peu de données. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel relevé justifie une lecture de la réponse avant de conclure à une divulgation ?",
    "indice": "Une taille inhabituelle attire l’attention ; seule l’observation des champs permet de savoir ce qui a changé.",
    "mesure": "Taille de la réponse de santé",
    "unite": "octets",
    "reference": 64
  },
  "J188": {
    "mode": "classement",
    "objectif": "Repérer les lots de validation d’entrées à examiner.",
    "contexte": "Les essais fictifs agrègent des soumissions de même taille et leurs rejets attendus ou inattendus. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Pour quel lot faut-il vérifier les règles de validation avant de qualifier le rejet ?",
    "indice": "Les voisins comparent un nombre de rejets. Ils ne connaissent pas l’intention du formulaire.",
    "mesure": "Rejets par lot de formulaires",
    "unite": "rejets",
    "reference": 22
  },
  "J189": {
    "mode": "recherche",
    "objectif": "Distinguer indisponibilité du stockage et refus de validation dans les réponses documentées.",
    "contexte": "Les extraits fictifs d’une spécification expliquent des familles de réponses observables.",
    "question": "Si tu reformules « corps invalide validation », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "La validation du corps invalide est documentée comme une entrée non conforme au contrat de l’API.",
      "Le stockage indisponible décrit une dépendance du service qui empêche une opération habituelle.",
      "Le manuel du client indique la version du format et les champs qu’il sait présenter."
    ],
    "requete": "corps invalide validation",
    "transfert": "stockage indisponible dépendance"
  },
  "J190": {
    "mode": "classement",
    "objectif": "Prioriser les écarts entre les réponses de l’API et son contrat déclaré.",
    "contexte": "Des jeux de tests fictifs comparent les réponses d’une API à la description publiée pour chaque version. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quelle limite du vote remarques-tu si un seul écart concerne une route essentielle ?",
    "indice": "Compare les cas voisins. Leur nombre d’écarts ne distingue pas les routes concernées.",
    "mesure": "Écarts de contrat sur un lot",
    "unite": "écarts",
    "reference": 8
  },
  "J191": {
    "mode": "recherche",
    "objectif": "Retrouver la distinction entre couche d’image et volume persistant.",
    "contexte": "Un glossaire fictif réunit trois descriptions d’objets utilisés par un conteneur.",
    "question": "Quel résultat pour « couche image construction » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « couche » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "Le réseau relie des services et délimite les échanges permis dans la composition.",
      "Une couche d’image porte le résultat d’une étape de construction et appartient à l’image distribuée.",
      "Un volume persistant conserve des données au-delà du cycle de vie d’un conteneur."
    ],
    "requete": "couche image construction",
    "transfert": "volume persistant données"
  },
  "J192": {
    "mode": "anomalie",
    "objectif": "Repérer une variation de taille d’image après une construction multi-étapes.",
    "contexte": "Les tailles sont issues de constructions fictives d’un même service avec des fonctionnalités comparables.",
    "question": "Quel écart demanderait de consulter le contenu des couches ?",
    "indice": "Une hausse de taille peut correspondre à un ajout attendu. Compare à la distribution de référence.",
    "mesure": "Taille de l’image finale",
    "unite": "Mo",
    "reference": 105
  },
  "J193": {
    "mode": "classement",
    "objectif": "Repérer les lots de conteneurs nécessitant une revue de configuration.",
    "contexte": "Un inventaire synthétique compte les différences par rapport à une configuration de référence. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel lot proche de la frontière relirais-tu en raison de l’incertitude ?",
    "indice": "Observe les étiquettes des voisins. Une seule différence peut avoir une conséquence importante.",
    "mesure": "Écarts aux paramètres attendus par lot",
    "unite": "écarts",
    "reference": 12
  },
  "J194": {
    "mode": "recherche",
    "objectif": "Retrouver le contrôle qui confirme une restriction de conteneur.",
    "contexte": "Un rapport de recette fictif distingue plusieurs protections observées.",
    "question": "Comment montrerais-tu que le passage classé pour « système fichiers lecture seule » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "Le contrôle des volumes décrit les chemins déclarés par le service et leur nécessité fonctionnelle.",
      "Le contrôle du système de fichiers vérifie la lecture seule sur les emplacements attendus par la politique.",
      "Le contrôle de capacité compare le privilège effectif d’un processus à la liste nécessaire à son rôle."
    ],
    "requete": "système fichiers lecture seule",
    "transfert": "capacité privilège processus"
  },
  "J195": {
    "mode": "classement",
    "objectif": "Trier les exceptions de conteneurs pour la prochaine revue.",
    "contexte": "Les durées proviennent d’un registre fictif d’exceptions qui doivent être justifiées et renouvelées.",
    "question": "Quelle exception nécessiterait de consulter sa date prévue de fin avant décision ?",
    "indice": "Le vote sur l’âge rapproche des précédents et ne remplace pas l’examen de l’échéance.",
    "mesure": "Ancienneté d’une exception",
    "unite": "jours",
    "reference": 24
  },
  "J196": {
    "mode": "recherche",
    "objectif": "Retrouver la partie du trajet d’une requête concernée par une observation.",
    "contexte": "Une documentation de service décrit trois segments du chemin de bout en bout.",
    "question": "Quelle phrase du premier résultat répond à « résolution DNS nom » ? Vérifie ce qu’il reste à justifier.",
    "indice": "Essaie de retirer « résolution » de ta recherche. Compare le classement et le sens des passages.",
    "documents": [
      "Le proxy assure le routage interne d’une requête valide vers le service déclaré.",
      "La couche de transport authentifiée relie la vérification du certificat au nom de service présenté.",
      "La résolution DNS associe un nom à une destination attendue pour commencer le trajet."
    ],
    "requete": "résolution DNS nom",
    "transfert": "proxy routage interne"
  },
  "J197": {
    "mode": "anomalie",
    "objectif": "Détecter un temps de transit interne atypique derrière un proxy.",
    "contexte": "Des mesures synthétiques chronomètrent uniquement le trajet interne entre proxy et service.",
    "question": "Quel relevé te ferait examiner ce segment avant les autres ?",
    "indice": "Sa distance aux mesures de référence est observable. Le temps global depuis le navigateur n’est pas mesuré ici.",
    "mesure": "Temps du trajet proxy vers service",
    "unite": "ms",
    "reference": 33
  },
  "J198": {
    "mode": "classement",
    "objectif": "Prioriser les retards de vérification de certificats à relire.",
    "contexte": "Les entrées fictives comptent les heures écoulées après la date prévue pour une vérification.",
    "question": "Quel retard apparemment ordinaire mériterait une vérification manuelle ?",
    "indice": "L’échéance du certificat et celle du contrôle ne sont pas la même date. Les voisins ne voient que le retard.",
    "mesure": "Retard depuis le contrôle prévu",
    "unite": "heures",
    "reference": 15
  },
  "J199": {
    "mode": "recherche",
    "objectif": "Distinguer deux causes documentées de perte d’accès à un service.",
    "contexte": "Une fiche d’assistance fictive fournit des extraits volontairement courts.",
    "question": "Quel résultat pour « certificat expiration validité » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « certificat » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "Le contrôle du service en amont compare la destination logique à celle que le proxy attend.",
      "Le contrôle de disponibilité vérifie qu’une sonde prévue a reçu une réponse dans le délai fixé.",
      "Le contrôle de validité relève l’expiration du certificat présenté pour le nom de service."
    ],
    "requete": "certificat expiration validité",
    "transfert": "amont service destination"
  },
  "J200": {
    "mode": "anomalie",
    "objectif": "Repérer une variation du nombre de services déclarés dans un inventaire public fictif.",
    "contexte": "Les lots inventorient des points d’entrée de périmètres fictifs de même taille, avant revue de confidentialité. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quelle variation vérifierais-tu aussi lorsque le total semble habituel ?",
    "indice": "Compare les totaux ; deux inventaires de même taille peuvent décrire des services différents.",
    "mesure": "Entrées publiées dans un inventaire",
    "unite": "entrées",
    "reference": 21
  },
  "J201": {
    "mode": "recherche",
    "objectif": "Retrouver la règle qui lie une décision à une identité ou à un objet.",
    "contexte": "La matrice fictive décrit identité, rôle et propriété avec des entrées distinctes.",
    "question": "Si tu reformules « identité session reconnue », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "La fiche d’identité indique comment le service associe une session reconnue à un acteur.",
      "La règle de propriété détermine quels dossiers de chaque objet peuvent être consultés par l’acteur.",
      "Le rôle regroupe un ensemble de permissions générales pour une famille d’actions."
    ],
    "requete": "identité session reconnue",
    "transfert": "propriété objet dossier"
  },
  "J202": {
    "mode": "classement",
    "objectif": "Trier des campagnes de contrôle des rôles d’après leurs divergences.",
    "contexte": "La campagne fictive compare les décisions d’accès observées aux règles prévues pour plusieurs rôles. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel classement demanderait de lire au moins une décision individuelle ?",
    "indice": "Des nombres voisins peuvent correspondre à des rôles de criticité très différente.",
    "mesure": "Décisions différentes de la matrice",
    "unite": "écarts",
    "reference": 12
  },
  "J203": {
    "mode": "recherche",
    "objectif": "Associer une décision de contrôle d’accès à la justification documentaire correcte.",
    "contexte": "L’audit utilise deux profils fictifs et une matrice préremplie. L’activité consiste à lire des résultats de contrôle.",
    "question": "Quel résultat pour « propriétaire dossier autorisation » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « propriétaire » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "L’ouverture d’une session confirme l’identité de l’utilisateur au moment de la connexion.",
      "Le propriétaire d’un dossier dispose de l’autorisation décrite pour ce dossier dans la matrice de revue.",
      "Le partage d’un dossier requiert une autorisation déléguée documentée avec son périmètre."
    ],
    "requete": "propriétaire dossier autorisation",
    "transfert": "autorisation déléguée partage"
  },
  "J204": {
    "mode": "anomalie",
    "objectif": "Repérer une variation inhabituelle des refus pour expiration dans les journaux.",
    "contexte": "Les journaux sont synthétiques et ne contiennent aucun identifiant réel. Le relevé agrège les refus par fenêtres égales. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel signal te ferait vérifier l’horodatage des événements ?",
    "indice": "Une variation du nombre de refus peut provenir d’un décalage d’horloge. Les comptes seuls ne le prouvent pas.",
    "mesure": "Refus pour échéance dépassée par fenêtre",
    "unite": "refus",
    "reference": 18
  },
  "J205": {
    "mode": "classement",
    "objectif": "Repérer les campagnes de non-régression à examiner après une correction.",
    "contexte": "Plusieurs campagnes fictives rejouent un ensemble de vérifications d’accès après correction. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Pour quelle campagne hésites-tu le plus à suivre le vote ?",
    "indice": "Regarde si les étiquettes voisines convergent et si une seule décision critique pourrait être cachée dans le total.",
    "mesure": "Contrôles divergents par campagne",
    "unite": "contrôles",
    "reference": 7
  },
  "J206": {
    "mode": "recherche",
    "objectif": "Trouver le document qui distingue inventaire de composants et évaluation d’un risque.",
    "contexte": "Trois extraits fictifs aident une équipe à justifier une revue de sécurité.",
    "question": "Comment montrerais-tu que le passage classé pour « SBOM nomenclature composants » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "Un bulletin de sécurité décrit une faiblesse connue ; l’équipe analyse ensuite sa pertinence pour le service.",
      "La nomenclature SBOM recense les composants présents et leur version dans la livraison vérifiée.",
      "Une exception identifie le périmètre couvert, sa justification et la date prévue de révision."
    ],
    "requete": "SBOM nomenclature composants",
    "transfert": "exception périmètre révision"
  },
  "J207": {
    "mode": "anomalie",
    "objectif": "Repérer une variation inhabituelle du nombre de composants inventoriés.",
    "contexte": "Les inventaires synthétiques concernent différentes constructions du même service. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel inventaire ferait vérifier la méthode de comptage avant d’interpréter son écart ?",
    "indice": "Une nomenclature peut inclure davantage de dépendances indirectes. L’écart ne prouve pas l’apparition d’un risque.",
    "mesure": "Composants dans une nomenclature",
    "unite": "composants",
    "reference": 94
  },
  "J208": {
    "mode": "recherche",
    "objectif": "Retrouver le critère de décision qui autorise la poursuite d’un déploiement.",
    "contexte": "Un dossier fictif contient une politique, une recette et un registre d’exception.",
    "question": "Quelle phrase du premier résultat répond à « blocage critère livraison » ? Vérifie ce qu’il reste à justifier.",
    "indice": "Essaie de retirer « blocage » de ta recherche. Compare le classement et le sens des passages.",
    "documents": [
      "L’exception indique son échéance et la justification conservée pour cette version précise.",
      "Le contrôle de service après livraison confirme le fonctionnement attendu sur le périmètre observé.",
      "La politique de blocage définit le critère de livraison qui appelle une revue avant toute décision humaine."
    ],
    "requete": "blocage critère livraison",
    "transfert": "exception échéance justification"
  },
  "J209": {
    "mode": "classement",
    "objectif": "Classer les relevés de récupération d’un service après retour à une version connue.",
    "contexte": "Chaque mesure représente une remise en service fictive chronométrée avec le même critère de stabilité.",
    "question": "À quel nouvel essai ajouterais-tu un contrôle fonctionnel avant de clore la récupération ?",
    "indice": "Une durée voisine aide au tri, mais ne décrit pas ce que le service renvoie.",
    "mesure": "Durée avant stabilisation",
    "unite": "min",
    "reference": 22
  },
  "J210": {
    "mode": "anomalie",
    "objectif": "Repérer un écart de durée dans un contrôle complet de reproductibilité.",
    "contexte": "Les contrôles comparés portent sur le même projet et sont exécutés sur des environnements pédagogiques équivalents.",
    "question": "Une durée courte et inhabituelle peut-elle mériter autant d’attention qu’une durée longue ?",
    "indice": "Un contrôle omis peut raccourcir la durée. Regarde les écarts des deux côtés de la référence.",
    "mesure": "Durée du contrôle sur copie neuve",
    "unite": "min",
    "reference": 19
  },
  "J211": {
    "mode": "recherche",
    "objectif": "Distinguer mesure observée et objectif de qualité du service.",
    "contexte": "Un petit corpus explique les indicateurs utilisés pour une synthèse d’exploitation.",
    "question": "Quel résultat pour « SLI mesure observée » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « SLI » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "Le SLO donne l’objectif attendu sur une période définie et explicite le périmètre concerné.",
      "Une trace suit le chemin d’une requête particulière à travers plusieurs composants.",
      "Le SLI est une mesure observée sur les requêtes ou intervalles retenus pour ce service."
    ],
    "requete": "SLI mesure observée",
    "transfert": "SLO objectif période"
  },
  "J212": {
    "mode": "anomalie",
    "objectif": "Repérer un changement inhabituel du délai de service dans une série de mesures.",
    "contexte": "Les mesures agrègent des fenêtres semblables. Chacune résume le délai sous lequel environ 95 % des requêtes ont été servies.",
    "question": "Quel point mériterait un contrôle de disponibilité en plus de la latence ?",
    "indice": "La latence porte ici sur les requêtes observées. Les requêtes perdues peuvent manquer dans cet indicateur.",
    "mesure": "Latence du service au percentile 95",
    "unite": "ms",
    "reference": 175
  },
  "J213": {
    "mode": "classement",
    "objectif": "Prioriser les indicateurs dont la dernière observation est anormalement ancienne.",
    "contexte": "Une fiche de suivi associe ici chaque indicateur à une source de même fréquence et au propriétaire qui peut la vérifier.",
    "question": "Quel âge serait classé différemment si la fréquence de collecte changeait ?",
    "indice": "Les voisins reflètent la fréquence du jeu d’apprentissage. Une source lente a sa propre cadence.",
    "mesure": "Âge de la dernière mesure",
    "unite": "min",
    "reference": 16
  },
  "J214": {
    "mode": "recherche",
    "objectif": "Repérer le passage qui rend une alerte exploitable.",
    "contexte": "Une revue fictive examine trois descriptions d’alertes avant de les confier à l’équipe.",
    "question": "Comment montrerais-tu que le passage classé pour « runbook action vérification » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "Le propriétaire désigne un destinataire disponible pour recevoir la notification et organiser la suite.",
      "Le catalogue de mesures donne la fréquence et l’unité de chaque relevé du service.",
      "Le runbook précise l’action de vérification possible et les observations à rapporter après réception."
    ],
    "requete": "runbook action vérification",
    "transfert": "propriétaire destinataire notification"
  },
  "J215": {
    "mode": "classement",
    "objectif": "Repérer les périodes qui consomment rapidement un budget d’erreur.",
    "contexte": "Le catalogue SLO fictif réserve un budget pour des périodes de même durée sur un service donné.",
    "question": "Quel cas incertain soumettrais-tu au responsable du service ?",
    "indice": "Cherche les voisins dont les étiquettes divergent. Le budget propre au service reste à consulter.",
    "mesure": "Minutes de service dégradé par période",
    "unite": "min",
    "reference": 10
  },
  "J216": {
    "mode": "recherche",
    "objectif": "Choisir la fiche qui correspond à une source de supervision donnée.",
    "contexte": "Une carte fictive décrit les sources de trois familles d’observations.",
    "question": "Quelle phrase du premier résultat répond à « agent métriques locales » ? Vérifie ce qu’il reste à justifier.",
    "indice": "Essaie de retirer « agent » de ta recherche. Compare le classement et le sens des passages.",
    "documents": [
      "Un agent fournit des métriques locales sur l’hôte et signale l’heure de collecte.",
      "Les compteurs SNMP décrivent l’interface observée et l’intervalle entre deux lectures.",
      "Une sonde de disponibilité consigne la présence d’une réponse et sa durée pour la cible fictive."
    ],
    "requete": "agent métriques locales",
    "transfert": "SNMP compteurs interface"
  },
  "J217": {
    "mode": "anomalie",
    "objectif": "Détecter une disponibilité de collecte atypique sur un groupe d’interfaces.",
    "contexte": "Chacune des fenêtres fictives couvre un groupe d’interfaces de même taille.",
    "question": "Quel écart t’inciterait à vérifier la collecte avant de déclarer un équipement indisponible ?",
    "indice": "Distingue absence de remontée et indisponibilité du service. Le lot ne mesure que la première.",
    "mesure": "Temps sans remontée par fenêtre",
    "unite": "s",
    "reference": 26
  },
  "J218": {
    "mode": "classement",
    "objectif": "Repérer les réserves de capacité à examiner en priorité.",
    "contexte": "Les volumes synthétiques desservent le même type de service et ont une capacité comparable.",
    "question": "Quel relevé justifierait de demander une seconde heure de mesure ?",
    "indice": "Compare les votes des voisins. Une pointe et une croissance durable peuvent commencer par la même valeur.",
    "mesure": "Croissance du stockage en une heure",
    "unite": "Mo",
    "reference": 220
  },
  "J219": {
    "mode": "anomalie",
    "objectif": "Comparer une série de retards simulés à un comportement ordinaire.",
    "contexte": "Le jeu contient des mesures synthétiques d’un contrôle récurrent, y compris des fenêtres de dégradation.",
    "question": "Quel seuil te ferait perdre un signal utile pour la revue ?",
    "indice": "Regarde quel point change de statut. Demande ensuite un contrôle indépendant de la sonde.",
    "mesure": "Délai de réponse de la sonde",
    "unite": "ms",
    "reference": 68
  },
  "J220": {
    "mode": "recherche",
    "objectif": "Distinguer remise d’une notification et prise en compte par l’équipe.",
    "contexte": "Une chronologie fictive réunit des extraits de suivi du système de notification.",
    "question": "Quelle phrase du premier résultat répond à « remise notification canal » ? Vérifie ce qu’il reste à justifier.",
    "indice": "Essaie de retirer « remise » de ta recherche. Compare le classement et le sens des passages.",
    "documents": [
      "L’acquittement indique la prise en charge annoncée par le destinataire de l’alerte.",
      "La recette associée précise les contrôles de suivi à effectuer après une observation.",
      "La remise de la notification marque l’arrivée sur le canal prévu et enregistre son horodatage."
    ],
    "requete": "remise notification canal",
    "transfert": "acquittement prise charge"
  },
  "J221": {
    "mode": "recherche",
    "objectif": "Sélectionner la vue adaptée à la question d’un lecteur.",
    "contexte": "Un catalogue fictif décrit trois vues d’observabilité pour des lecteurs différents.",
    "question": "Si tu reformules « direction impact service », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "La vue de suivi des travaux regroupe les actions en cours et les responsables désignés.",
      "La vue direction explique l’impact sur le service et la durée de dégradation pour les utilisateurs.",
      "La vue technique situe la latence par composant et oriente les observations de diagnostic."
    ],
    "requete": "direction impact service",
    "transfert": "technique composant latence"
  },
  "J222": {
    "mode": "classement",
    "objectif": "Repérer les résumés de service qui méritent une explication plus détaillée.",
    "contexte": "La vue de direction fictive retient une durée globale. La vue technique permettrait ensuite de rechercher les causes.",
    "question": "Quel cas de ton essai expliquerais-tu différemment à une équipe technique ?",
    "indice": "Compare les votes. Le temps de dégradation exprime l’impact, sans localiser le composant responsable.",
    "mesure": "Minutes dégradées par semaine",
    "unite": "min",
    "reference": 53
  },
  "J223": {
    "mode": "anomalie",
    "objectif": "Repérer une portion HTTP–base de données dont le temps de traversée dérive.",
    "contexte": "Des mesures synthétiques relient une demande HTTP à une lecture en base par un identifiant fictif.",
    "question": "Quelle valeur mérite de rechercher la trace complète dans les deux réglages ?",
    "indice": "Le délai d’une portion est une partie du trajet total. Situe-le d’abord parmi les mesures normales.",
    "mesure": "Durée de la portion corrélée",
    "unite": "ms",
    "reference": 72
  },
  "J224": {
    "mode": "recherche",
    "objectif": "Retrouver la bonne précaution d’interprétation pour une trace incomplète.",
    "contexte": "Une documentation fictive commente trois situations de suivi d’une requête.",
    "question": "Quelle phrase du premier résultat répond à « segment manquant trace » ? Vérifie ce qu’il reste à justifier.",
    "indice": "Essaie de retirer « segment » de ta recherche. Compare le classement et le sens des passages.",
    "documents": [
      "Un identifiant de corrélation relie les événements déjà présents pour une même demande.",
      "Un segment manquant dans une trace laisse une lacune d’observation ; il ne localise pas à lui seul un arrêt du service.",
      "Un segment lent présente une durée observée élevée entre deux repères disponibles."
    ],
    "requete": "segment manquant trace",
    "transfert": "segment lent durée"
  },
  "J225": {
    "mode": "anomalie",
    "objectif": "Détecter une variation qui justifie de vérifier l’unité d’un tableau de bord.",
    "contexte": "Un tableau synthétique affiche la même mesure après plusieurs exports dans la même unité déclarée.",
    "question": "Quelle variation te conduirait à consulter le libellé et la source ?",
    "indice": "Un changement de méthode peut produire un écart apparent. Compare les points au groupe de référence.",
    "mesure": "Durée publiée dans le tableau",
    "unite": "ms",
    "reference": 130
  },
  "J226": {
    "mode": "recherche",
    "objectif": "Retrouver la catégorie de ticket correspondant au besoin exprimé.",
    "contexte": "Le catalogue de support fictif distingue incident, problème et demande.",
    "question": "Comment montrerais-tu que le passage classé pour « incident interruption service » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "Un problème traite une cause possible de perturbations récurrentes et organise son investigation.",
      "Une demande concerne une prestation prévue au catalogue et sa réponse habituelle.",
      "Un incident décrit une interruption ou une dégradation observée du service à rétablir."
    ],
    "requete": "incident interruption service",
    "transfert": "problème cause récurrente"
  },
  "J227": {
    "mode": "classement",
    "objectif": "Repérer les fiches d’inventaire dont les liens de dépendance méritent une revue.",
    "contexte": "Plusieurs lots fictifs de même taille rassemblent des fiches de parc et leurs relations à confirmer. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel lot faut-il examiner malgré un vote partagé des exemples proches ?",
    "indice": "Les voisins reflètent un volume de relations ; une dépendance essentielle peut être la seule à vérifier.",
    "mesure": "Relations sans confirmation par lot",
    "unite": "relations",
    "reference": 19
  },
  "J228": {
    "mode": "anomalie",
    "objectif": "Repérer une durée de prise en charge inhabituelle pour une classe de tickets.",
    "contexte": "Les durées concernent une seule priorité de service dans un catalogue fictif.",
    "question": "Quel retard devient visible avec la marge la plus sensible ?",
    "indice": "Une référence par priorité aide à trier les cas. Le respect du délai convenu se vérifie dans le contrat de service.",
    "mesure": "Délai de prise en charge",
    "unite": "min",
    "reference": 36
  },
  "J229": {
    "mode": "classement",
    "objectif": "Repérer les tickets exigeant une relecture avant escalade.",
    "contexte": "Des dossiers fictifs de support avancé comportent une durée et le besoin de revue observé par un analyste.",
    "question": "Quel dossier récent peut encore mériter l’attention d’un spécialiste ?",
    "indice": "Le temps écoulé rapproche des cas. L’étendue de l’impact n’est pas exprimée dans cette mesure.",
    "mesure": "Temps de traitement déjà cumulé",
    "unite": "min",
    "reference": 95
  },
  "J230": {
    "mode": "recherche",
    "objectif": "Sélectionner une preuve de vérification pour un article d’assistance.",
    "contexte": "Des extraits d’une base de connaissance fictive expliquent l’auteur, la recette et l’entretien des articles.",
    "question": "Comment montrerais-tu que le passage classé pour « tiers recette résultat » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "Le champ auteur signale la personne qui peut répondre aux questions sur le périmètre.",
      "La recette par un tiers décrit le cas essayé, le résultat obtenu et les limites rencontrées.",
      "La mise à jour d’une version relie les modifications de l’article aux évolutions du service."
    ],
    "requete": "tiers recette résultat",
    "transfert": "mise à jour version"
  },
  "J231": {
    "mode": "recherche",
    "objectif": "Retrouver la pièce de préparation qui permet d’évaluer un incident simulé.",
    "contexte": "Le dossier fictif d’exercice contient des critères, des rôles et des repères temporels.",
    "question": "Quel résultat pour « critère succès observation » conserverais-tu si tu devais justifier ta décision à un autre apprenant ?",
    "indice": "Compare une recherche sur « critère » seul à la demande complète. Repère dans le texte un fait qui départage les résultats.",
    "documents": [
      "Un critère de succès associe une observation mesurable au résultat attendu de l’exercice.",
      "La chronologie fixe le repère de départ et les événements à rapprocher au bilan.",
      "La fiche de rôles indique qui coordonne, qui observe et qui consigne les décisions."
    ],
    "requete": "critère succès observation",
    "transfert": "chronologie repère départ"
  },
  "J232": {
    "mode": "classement",
    "objectif": "Prioriser les lots de signalements pendant une simulation d’incident.",
    "contexte": "Les fenêtres ont la même durée et les signalements proviennent d’un exercice de support fictif. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quels signalements supplémentaires rechercheraient les opérateurs avant de fixer la priorité ?",
    "indice": "Regarde le vote puis pense au nombre de personnes touchées. Beaucoup de messages peuvent venir d’une même équipe.",
    "mesure": "Signalements par fenêtre",
    "unite": "signalements",
    "reference": 26
  },
  "J233": {
    "mode": "recherche",
    "objectif": "Choisir deux sources qui étayent des affirmations différentes sur un incident.",
    "contexte": "Un dossier synthétique rassemble les descriptions de trois familles de preuves.",
    "question": "Si tu reformules « métrique évolution volume », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "Un journal conserve des événements datés dont le contexte peut aider à expliquer un symptôme.",
      "Une métrique résume l’évolution d’un volume ou d’un délai sur des fenêtres de temps comparables.",
      "Une trace établit le chemin d’une requête identifiée et la durée des segments observés."
    ],
    "requete": "métrique évolution volume",
    "transfert": "trace chemin requête"
  },
  "J234": {
    "mode": "anomalie",
    "objectif": "Repérer un retour à la stabilité plus lent que la référence après correction.",
    "contexte": "Les données sont issues de simulations de rétablissement du même service avec le même critère de stabilité.",
    "question": "Quel cas continuerais-tu à observer après la première accalmie ?",
    "indice": "Compare sa durée aux simulations de référence. Une mesure isolée n’établit pas à elle seule une stabilité durable.",
    "mesure": "Délai de stabilisation",
    "unite": "min",
    "reference": 29
  },
  "J235": {
    "mode": "classement",
    "objectif": "Trier les actions d’amélioration à suivre après une revue d’incident.",
    "contexte": "Le registre fictif de suivi note l’âge de chaque action et les décisions de revue prises sur les cas antérieurs.",
    "question": "Quelle action pourrais-tu classer différemment si son impact métier était connu ?",
    "indice": "Les voisins n’utilisent que le délai. Une action récente peut réduire un risque important.",
    "mesure": "Délai de suivi d’une action",
    "unite": "jours",
    "reference": 13
  },
  "J236": {
    "mode": "recherche",
    "objectif": "Retrouver l’autorité et la date de révision d’une politique.",
    "contexte": "Le corpus fictif de gouvernance documente les limites et la maintenance d’une politique.",
    "question": "Quelle phrase du premier résultat répond à « périmètre actifs couverts » ? Vérifie ce qu’il reste à justifier.",
    "indice": "Essaie de retirer « périmètre » de ta recherche. Compare le classement et le sens des passages.",
    "documents": [
      "Le registre d’exception conserve les justifications et décisions attachées aux demandes particulières.",
      "Le périmètre nomme les actifs couverts et les activités auxquelles la politique s’applique.",
      "La revue fixe une échéance et un responsable pour vérifier la pertinence de la politique."
    ],
    "requete": "périmètre actifs couverts",
    "transfert": "revue échéance responsable"
  },
  "J237": {
    "mode": "classement",
    "objectif": "Repérer les lots d’actifs dont la classification appelle une revue.",
    "contexte": "Des inventaires fictifs de même taille signalent des actifs encore dépourvus de catégorie validée. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel lot présente le plus d’incertitude pour la personne chargée du classement ?",
    "indice": "Cherche les votes partagés. Une information très sensible peut figurer dans un petit lot.",
    "mesure": "Étiquettes de classification manquantes",
    "unite": "étiquettes",
    "reference": 13
  },
  "J238": {
    "mode": "recherche",
    "objectif": "Associer une question de gouvernance à une politique documentée.",
    "contexte": "La bibliothèque fictive réunit plusieurs règles générales susceptibles de partager du vocabulaire.",
    "question": "Comment montrerais-tu que le passage classé pour « journaux durée conservation » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "La règle de sauvegarde prévoit une restauration vérifiée pour démontrer que la copie reste exploitable.",
      "La politique d’accès prévoit la revue périodique des rôles attribués aux acteurs du service.",
      "La règle sur les journaux fixe la durée de conservation des événements et l’usage autorisé de ces informations."
    ],
    "requete": "journaux durée conservation",
    "transfert": "sauvegarde restauration vérifiée"
  },
  "J239": {
    "mode": "anomalie",
    "objectif": "Repérer une politique dont la revue a pris un retard inhabituel.",
    "contexte": "Les données fictives décrivent des règles comparables après leur échéance. Le responsable doit ensuite vérifier la règle et son propriétaire.",
    "question": "Quel retard te ferait examiner la fiche de responsabilité en premier ?",
    "indice": "La distance à la référence décrit un retard, pas l’existence ou l’absence d’un propriétaire.",
    "mesure": "Jours depuis l’échéance de revue",
    "unite": "jours",
    "reference": 18
  },
  "J240": {
    "mode": "classement",
    "objectif": "Identifier les dossiers de preuve qui nécessitent un contrôle humain de couverture.",
    "contexte": "Les lots synthétiques regroupent le même nombre d’exigences ; chaque lien vers une preuve a été relu ou reste en attente. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel dossier à faible volume pourrait quand même couvrir une exigence critique ?",
    "indice": "Compare le vote des exemples proches puis explique ce que le simple comptage ignore.",
    "mesure": "Exigences sans preuve vérifiée par lot",
    "unite": "exigences",
    "reference": 10
  },
  "J241": {
    "mode": "recherche",
    "objectif": "Retrouver la différence entre actif essentiel et événement redouté dans un dossier de risque.",
    "contexte": "Les extraits fictifs relient le métier aux situations qu’une analyse doit examiner.",
    "question": "Si tu reformules « actif mission indispensable », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "Un événement redouté décrit une conséquence redoutée sur la mission, par exemple une indisponibilité prolongée.",
      "Une source de risque désigne l’origine possible d’une perturbation dans le contexte analysé.",
      "Un actif essentiel soutient une mission indispensable et son propriétaire peut en décrire la valeur."
    ],
    "requete": "actif mission indispensable",
    "transfert": "événement conséquence redoutée"
  },
  "J242": {
    "mode": "recherche",
    "objectif": "Appuyer une hypothèse sur le bon extrait d’un registre de risques.",
    "contexte": "Le registre synthétique distingue des dépendances de fournisseur, d’identité et de qualité des données.",
    "question": "Comment montrerais-tu que le passage classé pour « fournisseur délai livraison » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "Le scénario d’identité décrit l’indisponibilité du service chargé de reconnaître un utilisateur.",
      "Le scénario fournisseur relie un délai de livraison prolongé à l’interruption d’une activité dépendante.",
      "Le scénario de qualité des données relie un échantillon peu représentatif à une sortie incertaine du modèle."
    ],
    "requete": "fournisseur délai livraison",
    "transfert": "données modèle qualité"
  },
  "J243": {
    "mode": "classement",
    "objectif": "Repérer les dossiers de risque qui appellent une revue de l’impact chiffré.",
    "contexte": "Des dossiers fictifs contiennent une estimation d’indisponibilité et une étiquette de revue humaine.",
    "question": "Quel dossier demanderait de collecter la vraisemblance en plus de l’impact estimé ?",
    "indice": "Le vote situe une durée parmi les exemples. Il ne contient pas la probabilité de l’événement.",
    "mesure": "Durée d’indisponibilité estimée",
    "unite": "heures",
    "reference": 17
  },
  "J244": {
    "mode": "anomalie",
    "objectif": "Détecter une estimation d’impact inhabituelle pour tester la sensibilité d’un classement.",
    "contexte": "Les coûts fictifs utilisent la même échelle sur un périmètre et une durée comparables.",
    "question": "Quel risque glisse hors des cas à examiner quand la marge change ?",
    "indice": "Observe le cas proche de la frontière et précise l’incertitude de l’estimation avant de conclure.",
    "mesure": "Coût d’interruption estimé",
    "unite": "unités budgétaires",
    "reference": 120
  },
  "J245": {
    "mode": "recherche",
    "objectif": "Sélectionner la justification documentaire d’un traitement du risque.",
    "contexte": "Un registre fictif décrit trois décisions avec leur signification et leur suivi.",
    "question": "Si tu reformules « réduire mesure impact », quel mot te permet de retrouver la preuve la plus précise ?",
    "indice": "Lis un passage concurrent puis repère le terme qui distingue les deux sujets. Un bon score reste une piste à relire.",
    "documents": [
      "Éviter le risque implique de revoir l’activité qui produit l’exposition considérée.",
      "Réduire le risque consiste à choisir une mesure dont l’effet attendu sur l’impact ou la vraisemblance sera vérifié.",
      "Accepter le risque résiduel demande une décision explicite et une échéance de réévaluation."
    ],
    "requete": "réduire mesure impact",
    "transfert": "accepter risque résiduel"
  },
  "J246": {
    "mode": "recherche",
    "objectif": "Relier un résultat de contrôle à l’objectif de protection documenté.",
    "contexte": "Le corpus fictif décrit des contrôles de revue des comptes, du réseau et des services.",
    "question": "Comment montrerais-tu que le passage classé pour « comptes identité propriétaire » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "La revue des comptes rattache chaque identité à un propriétaire et à une utilisation attendue.",
      "La revue réseau conserve la justification des flux permis et leur lien avec les besoins de service.",
      "La revue des services compare les fonctions disponibles au périmètre déclaré pour la machine."
    ],
    "requete": "comptes identité propriétaire",
    "transfert": "réseau flux justifiés"
  },
  "J247": {
    "mode": "anomalie",
    "objectif": "Identifier un point de départ atypique dans les contrôles d’un canari.",
    "contexte": "Le jeu regroupe des essais synthétiques avant l’application d’un changement sur des machines témoins comparables.",
    "question": "Quelle référence testerais-tu une seconde fois avant une comparaison après changement ?",
    "indice": "Un point de départ inhabituel peut masquer l’effet du changement. Compare-le d’abord au lot ordinaire.",
    "mesure": "Temps du contrôle de référence",
    "unite": "ms",
    "reference": 115
  },
  "J248": {
    "mode": "classement",
    "objectif": "Prioriser les essais de retour arrière dont la durée mérite une revue.",
    "contexte": "Des essais fictifs mesurent le délai jusqu’au retour fonctionnel selon un contrôle commun.",
    "question": "Quelle durée mériterait une vérification de fonctionnement indépendante du vote ?",
    "indice": "La proximité des durées ne garantit pas la réussite de chaque contrôle après retour.",
    "mesure": "Durée du retour à l’état initial",
    "unite": "min",
    "reference": 23
  },
  "J249": {
    "mode": "anomalie",
    "objectif": "Repérer un changement de fréquence des refus après ajustement d’une règle.",
    "contexte": "Un banc de recette fictif mesure dans des fenêtres identiques combien de fonctions attendues restent refusées. Les valeurs affichées sont des moyennes sur plusieurs observations comparables.",
    "question": "Quel relevé invite à relire la règle avant de tirer une conclusion sur l’application ?",
    "indice": "Situe-le par rapport à la référence. Un refus observé signale le symptôme, sans identifier la règle responsable.",
    "mesure": "Refus de fonctions attendues par fenêtre",
    "unite": "refus",
    "reference": 14
  },
  "J250": {
    "mode": "recherche",
    "objectif": "Retrouver le passage qui justifie le suivi d’une exception après qualification.",
    "contexte": "Une équipe relit le dossier fictif d’un changement, de la comparaison à la clôture de la revue.",
    "question": "Comment montrerais-tu que le passage classé pour « avant après comparaison » justifie vraiment ton choix ?",
    "indice": "Essaie une recherche large puis ajoute le mot qui précise ton besoin. Cite quelques mots du passage et explique leur rapport avec la question.",
    "documents": [
      "Le registre d’exception lie chaque risque résiduel à une échéance de revue et à la personne chargée du suivi.",
      "Le dossier de livraison conserve la référence de la version du service concerné.",
      "La comparaison avant et après rapporte les observations conservées pour juger l’effet du changement."
    ],
    "requete": "avant après comparaison",
    "transfert": "exception échéance risque"
  }
});
