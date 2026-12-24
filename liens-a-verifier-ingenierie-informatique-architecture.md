# Liens à vérifier : ingénierie, informatique, architecture

Sous chaque lien figurent les informations à contrôler sur la page. Les fiches qui existaient déjà dans ces domaines sont comprises.

## À compléter

Aucune source marocaine lisible n'a donné ces informations. L'application affiche « À vérifier ».

- Seuils : toutes les écoles.
- Frais : toutes les écoles, sauf les frais de concours de l'ENA Oujda.
- Position sur la carte : FST Fès, ENA Agadir et ENA Oujda, absentes d'OpenStreetMap.
- Durée du cycle d'ingénieur de la FST Fès.
- Concours des ENSAM : matières et dates.
- Concours de l'INAU : contenu de l'épreuve. L'avis de concours est un PDF qui n'a pas pu être ouvert.
- Limite d'âge des ENA : moins de 25 ans selon Agadir, moins de 22 ans selon Rabat et Oujda.
- Qualités utiles : ingénieur topographe et ingénieur en cybersécurité.

## Changements à faire dans les fichiers partagés

Sans eux, le contrôle des fiches signale des types et des villes inconnus.

Dans `data/types-etablissement.json` :

```json
{ "id": "ensam", "nom": "ENSAM", "nom_complet": "École nationale supérieure d'arts et métiers", "couleur": "#4a5a78" },
{ "id": "fst", "nom": "FST", "nom_complet": "Faculté des sciences et techniques", "couleur": "#3f7a4a" },
{ "id": "est", "nom": "EST", "nom_complet": "École supérieure de technologie", "couleur": "#8a5a12" },
{ "id": "ecole-ingenieurs", "nom": "École d'ingénieurs", "nom_complet": "Autre école d'ingénieurs", "couleur": "#8a3f6b" }
```

Dans `data/villes.json` :

```json
{ "id": "agadir", "nom": "Agadir", "region": "Souss-Massa" },
{ "id": "fes", "nom": "Fès", "region": "Fès-Meknès" },
{ "id": "oujda", "nom": "Oujda", "region": "Oriental" }
```

Dans `data/ecoles/iav-hassan-2.json` (autre lot) : relier la formation de topographie au métier `ingenieur-topographe`.

Ensuite, `npm run catalogue` régénère `LIENS_A_VERIFIER.md`.

## Écoles

### École nationale d'architecture d'Agadir

- [ ] [ENA Agadir : admission](https://enaagadir.ac.ma/admission/)
  - acces / mode : concours
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat scientifique, technique ou économique, avec au moins 12/20 à l'examen régional. Moins de 25 ans à la date du concours. Présélection sur les notes du régional et du bac.
- [ ] [ENA Agadir : la formation](https://enaagadir.ac.ma/la-formation/)
  - formations / diplome : Diplôme national d'architecte
  - formations / duree annees : 6
- [ ] [ENA Agadir : à propos](https://enaagadir.ac.ma/a-propos/)

### École nationale d'architecture d'Oujda

- [ ] [ENA Oujda : accueil et inscriptions 2026-2027](https://www.enaoujda.ac.ma/)
  - frais : Frais de concours : 100 DH. Frais de scolarité : à vérifier.
- [ ] [ENA Oujda : admission](https://www.enaoujda.ac.ma/formation/admission)
  - acces / mode : concours
  - acces / bac sciences physiques : oui
  - acces / conditions : Nationalité marocaine, moins de 22 ans à la date du concours, baccalauréat scientifique, technique ou économique, avec au moins 12/20 à l'examen régional et à l'examen national. Présélection sur ces notes.
- [ ] [ENA Oujda : pédagogie](https://www.enaoujda.ac.ma/formation/p%C3%A9dagogie)
  - formations / diplome : Diplôme national d'architecte
  - formations / duree annees : 6
- [ ] [ENA Oujda : stages](https://www.enaoujda.ac.ma/formation/stages)

### École nationale d'architecture de Rabat

- [ ] [ENA Rabat : modalités d'accès](https://www.enarabat.ac.ma/modalite-dacces-modalite-dacces/)
  - acces / mode : concours
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat scientifique, technique ou économique, marocain ou étranger. Moins de 22 ans à la date du concours. Présélection sur la moyenne du bac.
- [ ] [ENA Rabat : présentation du cycle architecte](https://www.enarabat.ac.ma/presentation-cycle-architecte/)
- [ ] [Cour des comptes : rapport sur l'ENA de Rabat (PDF)](https://www.courdescomptes.ma/wp-content/uploads/2023/01/31_Ecole-Nationale-dArchitecture-de-Rabat.pdf)
  - formations / diplome : Diplôme d'architecte
  - formations / duree annees : 6
- [ ] [AMCI : répertoire des établissements 2025-2026](https://www.amci.ma/sites/default/files/2025-07/repertoire-des-etablissements-2025-2026.pdf)
  - formations / diplome : Diplôme d'architecte
  - formations / duree annees : 6
- [ ] [Loi 016-89 sur la profession d'architecte (ministère de la Justice)](https://adala.justice.gov.ma/api/uploads/2024/10/21/192122~1.PDF-1729501843306.pdf)
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/node/13517101215)
  - coordonnees : 33.98691, -6.86154

### École nationale des sciences appliquées de Marrakech

- [ ] [ENSA Marrakech : présentation de l'établissement](https://ensa-marrakech.uca.ma/en/school/presentation-of-the-institution/)
  - formations / diplome : Diplôme d'ingénieur d'État
  - formations / duree annees : 5
- [ ] [ENSA Marrakech : formation initiale et filières](https://ensa-marrakech.uca.ma/en/training/initial-training/)
- [ ] [ENSA Marrakech : consignes du concours commun 2026-2027 (PDF)](https://ensa-marrakech.uca.ma/wp-content/uploads/2026/07/Consignes_2026_2027.pdf)
  - acces / mode : concours
- [ ] [ENSA Safi : cycle préparatoire (PDF)](https://ensas.uca.ma/contenu/filieres/new/cp.pdf)
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat scientifique ou technique, avec une présélection nationale.
  - formations / diplome : Diplôme d'ingénieur d'État
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/way/317572788)
  - coordonnees : 31.64727, -8.02061

### École nationale supérieure d'arts et métiers de Casablanca

- [ ] [ENSAM Casablanca : présentation](https://ensam-casa.ma/presentation)
  - formations / duree annees : 5
- [ ] [ENSAM Casablanca : deux années préparatoires](https://ensam-casa.ma/filieres/details?id=47)
  - acces / mode : concours
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat scientifique ou technique : sciences mathématiques A ou B, sciences physiques, SVT, sciences et technologies électriques ou mécaniques, ou bac professionnel. Présélection, puis concours.
- [ ] [ENSAM Casablanca : règlement des études (PDF)](https://ensam-casa.ma/assets/pj/R%C3%A8glement-des-Etudes-ENSAM-Casa_1760444220_68ee3f3c8dcb5.pdf)
  - formations / diplome : Diplôme d'ingénieur d'État
  - formations / duree annees : 5
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/node/6575655585)
  - coordonnees : 33.5594, -7.56616

### École nationale supérieure d'informatique et d'analyse des systèmes

- [ ] [ENSIAS : grande école d'ingénieurs](https://ensias.um5.ac.ma/article/grande-ecole-ding%C3%A9nieurs)
  - acces / conditions : Après une classe préparatoire, ou avec un DEUG ou DEUST (mathématiques, informatique, physique) ou un DUT en informatique. Pour ces diplômes : mention Assez bien obtenue en deux ans, ou Bien en trois ans, et moins de 22 ans au 31 décembre 2026.
  - formations / diplome : Diplôme d'ingénieur d'État
  - formations / duree annees : 3
- [ ] [ENSIAS : annonce du concours 2026-2027 (PDF)](https://ensias.um5.ac.ma/sites/ensias.um5.ac.ma/files/Annonce%20concours%202026-2027_VF.pdf)
  - acces / mode : concours
  - acces / bac sciences physiques : sous conditions
  - acces / conditions : Après une classe préparatoire, ou avec un DEUG ou DEUST (mathématiques, informatique, physique) ou un DUT en informatique. Pour ces diplômes : mention Assez bien obtenue en deux ans, ou Bien en trois ans, et moins de 22 ans au 31 décembre 2026.
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/way/989241123)
  - coordonnees : 33.98418, -6.86759

### École supérieure de technologie de Casablanca

- [ ] [EST Casablanca : présentation](https://www.est-uh2c.ac.ma/estc/pr%C3%A9sentation/)
  - acces / mode : sélection sur dossier
  - acces / conditions : Baccalauréat scientifique, technique ou tertiaire selon la filière. 22 ans au plus au 31 décembre de l'année du concours.
  - formations / duree annees : 2
  - formations / duree annees : 2
- [ ] [EST Casablanca : génie informatique](https://www.est-uh2c.ac.ma/formation/formation-initiale/g%C3%A9nie-informatique-2/)
  - acces / bac sciences physiques : oui
- [ ] [EST Casablanca : avis aux bacheliers en liste d'attente 2026-2027 (PDF)](https://www.est-uh2c.ac.ma/media/documents/Avis_aux_bacheliers_des_Listes_d_attentes_publi%C3%A9__26-27.pdf)
  - formations / diplome : Diplôme universitaire de technologie (DUT)
  - formations / diplome : Diplôme universitaire de technologie (DUT)
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/way/140654869)
  - coordonnees : 33.54141, -7.6553

### Faculté des sciences et techniques de Fès

- [ ] [FST Fès : guide de l'étudiant 2025 (PDF)](https://fst-usmba.ac.ma/framework/uploads/2025/10/Guide-etudiant_FST_Fes_2025.pdf)
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat scientifique ou diplôme équivalent. Pré-inscription en ligne, puis étude du dossier. Le guide prévoit aussi la possibilité d'un test ou d'un concours.
  - formations / diplome : Licence en sciences et techniques (LST)
  - formations / duree annees : 3
- [ ] [FST Fès : formation initiale](https://fst-usmba.ac.ma/formation-initiale/)
  - acces / mode : sélection sur dossier
  - acces / conditions : Baccalauréat scientifique ou diplôme équivalent. Pré-inscription en ligne, puis étude du dossier. Le guide prévoit aussi la possibilité d'un test ou d'un concours.
  - formations / diplome : Diplôme d'ingénieur d'État

### Institut national d'aménagement et d'urbanisme

- [ ] [INAU : cursus académique (PDF)](https://inau.ac.ma/wp-content/uploads/2020/06/Flyer-cursus-INAU.pdf)
  - acces / mode : concours
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat en sciences physiques, sciences mathématiques, SVT, sciences agronomiques, sciences économiques ou arts appliqués, ou diplôme équivalent. Présélection, puis épreuve écrite.
  - formations / diplome : Diplôme de l'Institut national d'aménagement et d'urbanisme
  - formations / duree annees : 5
- [ ] [INAU : la formation académique](https://inau.ac.ma/la-formation-academique-a-linau/)
- [ ] [INAU : concours 2026-2027, présélection](https://inau.ac.ma/concours-de-linau-2026/)
  - acces / mode : concours
  - acces / conditions : Baccalauréat en sciences physiques, sciences mathématiques, SVT, sciences agronomiques, sciences économiques ou arts appliqués, ou diplôme équivalent. Présélection, puis épreuve écrite.
- [ ] [INAU : concours DINAU 2026, épreuves écrites](https://inau.ac.ma/concours-dinau-2026-epreuves-ecrites/)
  - acces / conditions : Baccalauréat en sciences physiques, sciences mathématiques, SVT, sciences agronomiques, sciences économiques ou arts appliqués, ou diplôme équivalent. Présélection, puis épreuve écrite.
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/node/13517101216)
  - coordonnees : 33.98741, -6.86099

## Concours

### Concours commun des ENSA

- [ ] [ENSA Marrakech : consignes du concours commun 2026-2027 (PDF)](https://ensa-marrakech.uca.ma/wp-content/uploads/2026/07/Consignes_2026_2027.pdf)
  - epreuves : Mathématiques (QCM), Physique (QCM)
  - modalites : Les deux QCM se passent ensemble, en 3 heures. Bonne réponse : +2 points. Mauvaise réponse : -1 point. Sans réponse : 0. Calculatrice interdite.
  - sessions / etapes / debut : 2026-07-22
  - sessions / etapes / fin : 2026-07-22
  - sessions / etapes / debut : 2026-07-25

### Concours commun des ENSAM

- [ ] [ENSAM Casablanca : deux années préparatoires](https://ensam-casa.ma/filieres/details?id=47)
  - modalites : Présélection, puis concours pour les candidatures retenues.

### Concours d'accès à l'INAU (DINAU)

- [ ] [INAU : concours 2026-2027, présélection](https://inau.ac.ma/concours-de-linau-2026/)
  - modalites : Présélection, puis épreuve écrite pour les personnes convoquées.
- [ ] [INAU : concours DINAU 2026, épreuves écrites](https://inau.ac.ma/concours-dinau-2026-epreuves-ecrites/)
  - epreuves : Épreuve écrite
  - modalites : Présélection, puis épreuve écrite pour les personnes convoquées.
  - sessions / etapes / debut : 2026-09-06
  - sessions / etapes / fin : 2026-09-06

### Concours des écoles nationales d'architecture

- [ ] [ENA Rabat : modalités d'accès](https://www.enarabat.ac.ma/modalite-dacces-modalite-dacces/)
- [ ] [Site des inscriptions au concours des ENA](https://www.concoursena.ma) (page pas encore ouverte)
- [ ] [ENA Agadir : admission](https://enaagadir.ac.ma/admission/)
  - epreuves : Expression écrite (QCM), Dessin et expression graphique
  - modalites : Présélection sur les notes de l'examen régional et du baccalauréat, puis épreuves pour les candidatures présélectionnées.
- [ ] [ENA Oujda : admission](https://www.enaoujda.ac.ma/formation/admission)
  - epreuves : Expression écrite (QCM), Dessin et expression graphique
  - modalites : Présélection sur les notes de l'examen régional et du baccalauréat, puis épreuves pour les candidatures présélectionnées.
- [ ] [ENA Agadir : clôture des pré-inscriptions 2026-2027](https://enaagadir.ac.ma/2026/07/13/cloture-des-pre-inscriptions-en-ligne-2026-2027/)
  - sessions / etapes / fin : 2026-07-13

## Métiers

### Architecte

- [ ] [Loi 016-89 sur la profession d'architecte (ministère de la Justice)](https://adala.justice.gov.ma/api/uploads/2024/10/21/192122~1.PDF-1729501843306.pdf)
  - quotidien : Concevoir des bâtiments et des lotissements, Établir les plans, Superviser l'exécution des plans, Vérifier les calculs des entrepreneurs, si le client le demande
  - debouches : À son compte, comme salarié, comme associé d'une société d'architectes, dans l'administration, une collectivité, un établissement public, ou dans l'enseignement.
  - bon a savoir : Après le diplôme, la loi prévoit un stage de deux ans et une autorisation, puis l'inscription à l'Ordre national des architectes.
- [ ] [AMCI : répertoire des établissements 2025-2026](https://www.amci.ma/sites/default/files/2025-07/repertoire-des-etablissements-2025-2026.pdf)
  - etudes : Diplôme d'architecte, en 6 ans.

### Data scientist

- [ ] [INSEA : filière data science (PDF)](https://insea.ac.ma/files/DS_fiche_description_2022.pdf)
  - quotidien : Collecter et préparer de grandes quantités de données, Construire des modèles de prédiction, Visualiser les données et expliquer les résultats, Développer des applications d'intelligence artificielle
  - qualites : Maths et statistiques, Informatique, Communication
  - bon a savoir : Le métier a des voisins proches : data analyst, ingénieur big data, data architect.
- [ ] [ENSA Safi : filières informatique et données (PDF)](https://ensas.uca.ma/contenu/filieres/new/info.pdf)
  - debouches : Industrie, services et grandes entreprises, dans le public et le privé.
- [ ] [ENSA Marrakech : présentation de l'établissement](https://ensa-marrakech.uca.ma/en/school/presentation-of-the-institution/)
  - etudes : Diplôme d'ingénieur d'État en 5 ans, par exemple dans une filière data science et intelligence artificielle.
- [ ] [ENSA Marrakech : formation initiale et filières](https://ensa-marrakech.uca.ma/en/training/initial-training/)
  - etudes : Diplôme d'ingénieur d'État en 5 ans, par exemple dans une filière data science et intelligence artificielle.

### Développeur web, mobile et logiciel

- [ ] [Université internationale de Rabat : ingénieur développement web et mobile](https://tawjihi.uir.ac.ma/fr/metiers/ingenieur/ingenieur-developpement-web-mobile)
  - quotidien : Définir le projet et les besoins avec le client, Concevoir l'architecture technique, Programmer, tester et corriger, Faire évoluer l'application, Former les personnes qui vont l'utiliser
  - qualites : Curiosité, Rigueur, Autonomie, Esprit d'équipe, Créativité
  - bon a savoir : Écrire du code n'est qu'une partie du travail : il faut aussi écouter le client, expliquer ses choix et suivre les nouvelles technologies.
  - etudes : Plusieurs chemins : un DUT Génie informatique, par exemple à l'EST Casablanca, ou un diplôme d'ingénieur (bac + 5).
- [ ] [Université internationale de Rabat : ingénieur informatique](https://tawjihi.uir.ac.ma/fr/metiers/ingenieur/ingenieur-informatique)
  - quotidien : Définir le projet et les besoins avec le client, Concevoir l'architecture technique, Programmer, tester et corriger, Faire évoluer l'application, Former les personnes qui vont l'utiliser
- [ ] [EST Casablanca : génie informatique](https://www.est-uh2c.ac.ma/formation/formation-initiale/g%C3%A9nie-informatique-2/)
  - debouches : Entreprises de toutes tailles, publiques ou privées, dans la finance, l'informatique ou la grande distribution, par exemple.
  - etudes : Plusieurs chemins : un DUT Génie informatique, par exemple à l'EST Casablanca, ou un diplôme d'ingénieur (bac + 5).

### Ingénieur en cybersécurité

- [ ] [ENSA Tanger : filière cybersécurité](https://ensat.ac.ma/Portail/gcys/)
  - quotidien : Évaluer les risques informatiques d'une organisation, Mener des tests d'intrusion et des audits de sécurité, Analyser des logiciels malveillants, Mettre en place une stratégie de protection
  - bon a savoir : La technique ne suffit pas : protéger des données demande aussi de connaître les normes et les règles juridiques.
  - etudes : Diplôme d'ingénieur, par exemple dans les filières cybersécurité de l'ENSA de Tanger, de l'ENSA d'El Jadida ou de l'ENSIAS.
- [ ] [ENSA El Jadida : formation initiale et débouchés](https://www.ensaj.ucd.ac.ma/formation-initiale-2/)
  - debouches : Dans le public et le privé : administration de la sécurité, architecture de sécurité, cryptologie, conseil, audit ou gestion de projet.
  - etudes : Diplôme d'ingénieur, par exemple dans les filières cybersécurité de l'ENSA de Tanger, de l'ENSA d'El Jadida ou de l'ENSIAS.
- [ ] [ENSIAS : grande école d'ingénieurs](https://ensias.um5.ac.ma/article/grande-ecole-ding%C3%A9nieurs)
  - etudes : Diplôme d'ingénieur, par exemple dans les filières cybersécurité de l'ENSA de Tanger, de l'ENSA d'El Jadida ou de l'ENSIAS.

### Ingénieur en génie civil

- [ ] [Université internationale de Rabat : ingénieur génie civil](https://tawjihi.uir.ac.ma/fr/metiers/ingenieur/ingenieur-genie-civil)
  - quotidien : Concevoir les plans et les structures des ouvrages, Faire les études techniques et financières, Suivre l'avancement du chantier, Coordonner les personnes qui participent au projet, Veiller à la qualité, à la sécurité et aux délais
  - qualites : Rigueur, Esprit logique, Organisation, Esprit d'équipe, Résistance au stress
  - etudes : Bac + 5, en école d'ingénieurs. Par exemple, l'ENSA de Tétouan propose les options bâtiment et travaux publics, et ouvrages d'art.
- [ ] [Université privée de Marrakech : métiers du génie civil](https://upm.ac.ma/explorez-les-metiers-metiers-en-genie-civil/)
  - bon a savoir : Le métier ne se passe pas que sur les chantiers : le calcul des structures se fait surtout au bureau, avec quelques visites sur place.
- [ ] [ENSA El Jadida : formation initiale et débouchés](https://www.ensaj.ucd.ac.ma/formation-initiale-2/)
  - debouches : Entreprises du BTP, bureaux d'études, sociétés de contrôle technique, administrations, collectivités locales et cabinets de conseil.
- [ ] [ENSA Tétouan : filière génie civil](https://www.uae.ac.ma/formations/ensate/genie-civil-options-1-batiment-et-travaux-publics-2-ouvrages-dart)
  - etudes : Bac + 5, en école d'ingénieurs. Par exemple, l'ENSA de Tétouan propose les options bâtiment et travaux publics, et ouvrages d'art.

### Ingénieur en génie industriel

- [ ] [ENSAM Casablanca : génie des systèmes industriels](https://www.ensam-casa.ma/filieres/details?id=15)
  - quotidien : Encadrer une équipe de production, Coordonner les étapes de fabrication, Améliorer la qualité, les coûts et les délais, Organiser la maintenance et la logistique
  - debouches : Production, maintenance, qualité, logistique ou conseil, par exemple dans l'automobile, l'aéronautique, l'agroalimentaire, la pharmacie ou l'énergie.
  - bon a savoir : C'est un métier au croisement de la technique et de la gestion : la formation comprend aussi du management et du droit des affaires.
  - etudes : Diplôme d'ingénieur d'État. À l'ENSAM Casablanca, la filière dure 3 ans après deux années préparatoires ou un bac+2.
- [ ] [ENSA Safi : génie industriel (PDF)](https://ensas.uca.ma/contenu/filieres/new/indus.pdf)
  - quotidien : Encadrer une équipe de production, Coordonner les étapes de fabrication, Améliorer la qualité, les coûts et les délais, Organiser la maintenance et la logistique
  - qualites : Prise de décision, Négociation, Communication, Gestion de projet
- [ ] [ENSA El Jadida : formation initiale et débouchés](https://www.ensaj.ucd.ac.ma/formation-initiale-2/)
  - debouches : Production, maintenance, qualité, logistique ou conseil, par exemple dans l'automobile, l'aéronautique, l'agroalimentaire, la pharmacie ou l'énergie.

### Ingénieur topographe

- [ ] [IAV Hassan II : école des sciences géomatiques et de l'ingénierie topographique (PDF)](https://iav.ac.ma/sites/default/files/2020-06/SGIT.pdf)
  - quotidien : Collecter des mesures sur le terrain, Traiter ces données et produire des cartes numériques, Travailler sur le cadastre et l'expertise foncière, Utiliser des images aériennes ou satellites
  - debouches : Public et semi-public : urbanisme, habitat, équipement, agriculture. Privé : bureaux d'études, travaux topographiques, logiciels, télécommunications.
  - bon a savoir : Le métier mêle terrain et ordinateur : la formation comprend la télédétection, la photogrammétrie et les systèmes d'information géographique.
  - etudes : Cinq ans après le bac à l'IAV Hassan II : deux ans de cycle préparatoire, un concours, puis trois ans de cycle ingénieur.

### Urbaniste

- [ ] [INAU : cursus académique (PDF)](https://inau.ac.ma/wp-content/uploads/2020/06/Flyer-cursus-INAU.pdf)
  - debouches : Agences urbaines, bureaux d'études, inspections régionales de l'urbanisme, collectivités territoriales, ministères et organismes internationaux.
  - bon a savoir : On peut y venir après d'autres études : l'INAU accueille en master des profils variés, comme le droit, l'économie, la géographie, l'architecture ou le génie civil.
  - etudes : Diplôme de l'INAU en 5 ans après le bac, ou master spécialisé en 2 ans après une licence, un diplôme d'architecte ou d'ingénieur.
- [ ] [INAU : la formation académique](https://inau.ac.ma/la-formation-academique-a-linau/)
  - quotidien : Préparer les plans qui fixent ce qu'on peut construire et où, Mener des études sur un quartier, les déplacements ou le patrimoine, Étudier des demandes de construction ou de lotissement, Monter et piloter des projets avec les partenaires du territoire
  - qualites : Communication, Conduite de projet, Travail avec des partenaires variés
- [ ] [Agence urbaine de Tanger : notre métier](https://aut.gov.ma/metier)
  - quotidien : Préparer les plans qui fixent ce qu'on peut construire et où, Mener des études sur un quartier, les déplacements ou le patrimoine, Étudier des demandes de construction ou de lotissement, Monter et piloter des projets avec les partenaires du territoire

## Domaines

### Architecture

- [ ] [ENA Agadir : la formation](https://enaagadir.ac.ma/la-formation/)
  - etudes : Le projet en atelier, l'urbanisme, le dessin et l'expression visuelle, les sciences et techniques, les sciences humaines et les langues.
  - idee recue : Le dessin ne suffit pas : on étudie aussi les sciences, l'urbanisme et les sciences humaines.
- [ ] [Loi 016-89 sur la profession d'architecte (ministère de la Justice)](https://adala.justice.gov.ma/api/uploads/2024/10/21/192122~1.PDF-1729501843306.pdf)
  - debouches : Architecte indépendant, salarié ou associé dans une société, fonctionnaire de l'État ou d'une collectivité, enseignant.
- [ ] [ENA Agadir : admission](https://enaagadir.ac.ma/admission/)
  - matieres utiles : Dessin, Expression écrite

### Informatique

- [ ] [ENSA Safi : filières informatique et données (PDF)](https://ensas.uca.ma/contenu/filieres/new/info.pdf)
  - etudes : Les mathématiques, la programmation, les bases de données, les réseaux, la sécurité et l'intelligence artificielle.
  - debouches : Développeur, data analyst, ingénieur big data, administrateur de bases de données ou consultant, dans l'industrie et les services, publics et privés.
- [ ] [EST Casablanca : génie informatique](https://www.est-uh2c.ac.ma/formation/formation-initiale/g%C3%A9nie-informatique-2/)
  - matieres utiles : Mathématiques, Langues
  - idee recue : On ne passe pas tout son temps à coder : langues, communication, gestion, projets et stages font aussi partie du programme.

### Ingénierie

- [ ] [ENSA Marrakech : formation initiale et filières](https://ensa-marrakech.uca.ma/en/training/initial-training/)
  - etudes : Un cycle préparatoire, puis une spécialité. À l'ENSA Marrakech : informatique, industrie et logistique, réseaux, électronique embarquée, biomédical, finance, mécatronique.
- [ ] [ENSA Marrakech : consignes du concours 2026-2027 (PDF)](https://ensa-marrakech.uca.ma/wp-content/uploads/2026/07/Consignes_2026_2027.pdf)
  - matieres utiles : Mathématiques, Physique
- [ ] [ENSA Safi : filières informatique et données (PDF)](https://ensas.uca.ma/contenu/filieres/new/info.pdf)
  - idee recue : Il n'y a pas que des calculs : la gestion de projet, l'entrepreneuriat et l'anglais font aussi partie du programme.
- [ ] [ENSA El Jadida : formation initiale et débouchés](https://www.ensaj.ucd.ac.ma/formation-initiale-2/)
  - debouches : Bureaux d'études, production, qualité, maintenance, logistique ou conseil, dans l'industrie, le bâtiment et les travaux publics, les services et l'administration.
