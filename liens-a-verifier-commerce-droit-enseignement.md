# Liens à vérifier : commerce et gestion, droit, enseignement

Sous chaque lien figurent les informations à contrôler sur la page.
Ce fichier couvre les fiches ajoutées ou modifiées dans ce lot. Il pourra être supprimé une fois `LIENS_A_VERIFIER.md` régénéré.

## Changements à faire dans les fichiers partagés

Sans ces ajouts, `npm run catalogue` refuse les nouvelles écoles. Si un autre lot a déjà ajouté une entrée, garder une seule fois chaque `id`.

À ajouter dans `data/types-etablissement.json` :

```json
[
  {
    "id": "fsjes",
    "nom": "FSJES",
    "nom_complet": "Faculté des sciences juridiques, économiques et sociales",
    "couleur": "#7a3f73"
  },
  {
    "id": "esef",
    "nom": "ESEF",
    "nom_complet": "École supérieure de l'éducation et de la formation",
    "couleur": "#2b7a62"
  },
  {
    "id": "ens",
    "nom": "ENS",
    "nom_complet": "École normale supérieure",
    "couleur": "#4f6b1f"
  },
  {
    "id": "est",
    "nom": "EST",
    "nom_complet": "École supérieure de technologie",
    "couleur": "#8a6410"
  }
]
```

À ajouter dans `data/villes.json` :

```json
[
  {
    "id": "agadir",
    "nom": "Agadir",
    "region": "Souss-Massa"
  },
  {
    "id": "berrechid",
    "nom": "Berrechid",
    "region": "Casablanca-Settat"
  },
  {
    "id": "sale",
    "nom": "Salé",
    "region": "Rabat-Salé-Kénitra"
  },
  {
    "id": "settat",
    "nom": "Settat",
    "region": "Casablanca-Settat"
  }
]
```

Puis lancer `npm run catalogue` pour régénérer `LIENS_A_VERIFIER.md`.

## Écoles

### École nationale de commerce et de gestion de Settat

- [ ] [ENCG Tanger : diplôme de l'ENCG et accès](https://encgt.ma/diplome-de-lencg/)
  - acces / mode : concours
- [ ] [Université Hassan Ier : ENCG de Settat](https://www.uh1.ac.ma/composantes/sciences-juridiques-politiques-economiques-et-de-gestion/ecole-nationale-de-commerce-et-de-gestion-de-settat/)
- [ ] [ENCG Marrakech : conditions d'accès, TAFEM et TAFSEM (PDF)](https://www.uca.ma/public/files/docs/site-158-4ea1895e76441128dd0a323af0766bf2-452054704.pdf)
  - acces / mode : concours
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat Sciences expérimentales, Sciences mathématiques, Sciences économiques, gestion comptable ou bac professionnel de gestion. Présélection sur les notes du bac, puis test écrit (TAFEM).
- [ ] [AMCI : répertoire des établissements 2025-2026](https://www.amci.ma/sites/default/files/2025-07/repertoire-des-etablissements-2025-2026.pdf)
  - formations / diplome : Diplôme de l'ENCG
  - formations / duree annees : 5
- [ ] [ENCG Settat : formation initiale](https://encg-settat.ma/formation-initiale)
  - formations / duree annees : 5
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/way/292378419)
  - coordonnees : 33.03358, -7.61659

### École normale supérieure de Casablanca

- [ ] [ENS Casablanca : pré-inscription en licence d'éducation 2026-2027](https://www.enscasa.ac.ma/preinscription-licences/)
  - acces / mode : concours
  - acces / conditions : Pour l'entrée en deuxième année : Bac+1 dans la matière choisie (toutes filières pour le primaire et le sport) et 22 ans au maximum au 31 décembre 2026.
  - formations / diplome : Licence d'éducation
- [ ] [Université Cadi Ayyad : brochure du cycle de licence en éducation 2022-2023 (PDF)](https://www.uca.ma/public/files/docs/site-163-3987ccc1deb9bd7262436ca6923e6b61-371313667.pdf)
  - formations / duree annees : 3
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/way/140654867)
  - coordonnees : 33.53925, -7.65897

### École supérieure de l'éducation et de la formation d'Agadir

- [ ] [ESEF Agadir : licence d'éducation, physique et chimie](https://esef.uiz.ac.ma/en/education-license-secondary-teaching-physics-and-chemistry/)
  - acces / mode : concours
  - acces / conditions : Baccalauréat ou diplôme équivalent, 21 ans au maximum. Étude du dossier, puis concours d'entrée.
  - formations / diplome : Licence d'éducation
  - formations / duree annees : 3
- [ ] [ESEF Agadir : licence d'éducation, enseignement primaire](https://esef.uiz.ac.ma/en/education-license-primary-teaching-primary-education/)
  - acces / mode : concours
  - acces / conditions : Baccalauréat ou diplôme équivalent, 21 ans au maximum. Étude du dossier, puis concours d'entrée.
  - formations / diplome : Licence d'éducation
- [ ] [Université Cadi Ayyad : brochure du cycle de licence en éducation 2022-2023 (PDF)](https://www.uca.ma/public/files/docs/site-163-3987ccc1deb9bd7262436ca6923e6b61-371313667.pdf)
  - formations / duree annees : 3
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/way/1019708904)
  - coordonnees : 30.41115, -9.54319

### École supérieure de l'éducation et de la formation de Berrechid

- [ ] [ESEF Berrechid : enseignement primaire](https://www-esef.uh1.ac.ma/?p=717)
  - acces / mode : concours
  - formations / diplome : Licence d'éducation
- [ ] [ESEF Berrechid : présentation](https://www-esef.uh1.ac.ma/?page_id=692)
  - acces / mode : concours
  - acces / conditions : Baccalauréat ou diplôme équivalent, et baccalauréat scientifique pour la physique-chimie. Sélection sur dossier, puis entretien.
  - formations / diplome : Licence d'éducation
  - formations / duree annees : 3
  - formations / diplome : Licence d'éducation
  - formations / duree annees : 3
- [ ] [ESEF Berrechid : enseignement secondaire, sciences physiques et chimiques](https://www-esef.uh1.ac.ma/?p=757)
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat ou diplôme équivalent, et baccalauréat scientifique pour la physique-chimie. Sélection sur dossier, puis entretien.
  - formations / diplome : Licence d'éducation
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/way/1301400037)
  - coordonnees : 33.25852, -7.58576

### École supérieure de technologie d'Agadir

- [ ] [EST Agadir : DUT Techniques de management](https://www.esta.ac.ma/?page_id=121)
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat Sciences physiques, Sciences de la vie et de la Terre, Sciences mathématiques, Sciences économiques ou Sciences de gestion comptable.
  - formations / diplome : Diplôme universitaire de technologie (DUT)
  - formations / duree annees : 2
- [ ] [AMCI : répertoire des établissements 2025-2026](https://www.amci.ma/sites/default/files/2025-07/repertoire-des-etablissements-2025-2026.pdf)
  - formations / diplome : Diplôme universitaire de technologie (DUT)
  - formations / duree annees : 2

### Faculté des sciences juridiques, économiques et sociales Aïn Sebaâ

- [ ] [FSJES Aïn Sebaâ : pré-candidatures en 1re année 2025 (PDF)](https://fsjesas.univh2c.ma/wp-content/uploads/2025/08/OUVERTURE-DES-PRE-CANDIDATURES-EN-LIGNE-1-ere-annee-TC-1.pdf)
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat. Pré-inscription en ligne, puis dépôt du dossier à la faculté.
- [ ] [AMCI : répertoire des établissements 2025-2026](https://www.amci.ma/sites/default/files/2025-07/repertoire-des-etablissements-2025-2026.pdf)
  - formations / diplome : Licence
  - formations / duree annees : 3
- [ ] [FSJES Aïn Sebaâ : candidature à la licence Droit des affaires (2024)](https://fsjesas.univh2c.ma/candidature-pour-lacces-a-la-premiere-annee-de-la-licence-droit-des-affaires/)
  - formations / diplome : Licence
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/way/285573275)
  - coordonnees : 33.59333, -7.53145

### Faculté des sciences juridiques, économiques et sociales de Marrakech

- [ ] [FSJES Marrakech : licence fondamentale](http://www4.fsjes.uca.ma/?page_id=1229)
  - formations / diplome : Licence d'études fondamentales
  - formations / duree annees : 3
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/way/127127590)
  - coordonnees : 31.66434, -7.99934

### Faculté des sciences juridiques, économiques et sociales de Salé

- [ ] [FSJES Salé : licence de droit en français (PDF)](https://fsjes-sale.um5.ac.ma/sites/default/files/Droit%20en%20fran%C3%A7ait.pdf)
  - acces / mode : inscription directe
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat toutes séries ou diplôme équivalent. Pré-inscription en ligne, puis dépôt du dossier.
  - formations / diplome : Licence d'études fondamentales en droit
  - formations / duree annees : 3
- [ ] [FSJES Salé : avis d'inscription 2025-2026 (PDF)](https://fsjes-sale.um5.ac.ma/sites/default/files/AVIS%20INSCRIPTION%202025%202026.pdf)
  - acces / conditions : Baccalauréat toutes séries ou diplôme équivalent. Pré-inscription en ligne, puis dépôt du dossier.
  - frais : 100 dirhams d'assurance à l'inscription.
- [ ] [AMCI : répertoire des établissements 2025-2026](https://www.amci.ma/sites/default/files/2025-07/repertoire-des-etablissements-2025-2026.pdf)
  - formations / duree annees : 3

### Faculté des sciences juridiques, économiques et sociales de Souissi

- [ ] [FSJES Souissi : guide 2019-2020 (PDF)](https://www.um5.ac.ma/um5/sites/default/files/docs/academique/Livret%20FSJES-Souissi.pdf)
  - acces / mode : inscription directe
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat ou diplôme équivalent. L'inscription dépend du lieu : Yacoub El Mansour à Rabat et la préfecture de Skhirat-Témara.
  - formations / diplome : Licence fondamentale
- [ ] [AMCI : répertoire des établissements 2025-2026](https://www.amci.ma/sites/default/files/2025-07/repertoire-des-etablissements-2025-2026.pdf)
  - formations / duree annees : 3
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/way/152609311)
  - coordonnees : 33.98732, -6.86454

### Institut supérieur de commerce et d'administration des entreprises de Casablanca

- [ ] [Groupe ISCAE : licence fondamentale en gestion](https://www.groupeiscae.ma/formations-academiqueslicence-fondamentale-en-gestion/)
  - acces / mode : concours
  - acces / bac sciences physiques : oui
  - acces / conditions : Baccalauréat scientifique ou économique, marocain ou équivalent. Ne pas dépasser 21 ans au 31 décembre de l'année du concours.
  - formations / diplome : Licence fondamentale en gestion
  - formations / duree annees : 3
- [ ] [OpenStreetMap : position de l'école](https://www.openstreetmap.org/way/515530193)
  - coordonnees : 33.52708, -7.63811

## Concours

### Concours de la licence en gestion de l'ISCAE

- [ ] [Groupe ISCAE : licence fondamentale en gestion](https://www.groupeiscae.ma/formations-academiqueslicence-fondamentale-en-gestion/)
  - epreuves : Épreuve écrite, Épreuve orale
  - modalites : Présélection sur les résultats du bac, puis écrit et oral. En 2022, les frais de concours étaient de 500 dirhams, non remboursables.
- [ ] [Groupe ISCAE : concours de la licence en gestion 2022-2023 (PDF)](https://groupeiscae.ma/wp-content/uploads/2022/06/PRConcours-LFG-2022.pdf)
  - modalites : Présélection sur les résultats du bac, puis écrit et oral. En 2022, les frais de concours étaient de 500 dirhams, non remboursables.

### Concours des licences d'éducation (ESEF)

- [ ] [ESEF Berrechid : présentation](https://www-esef.uh1.ac.ma/?page_id=692)
  - epreuves : Étude du dossier, Entretien oral
  - modalites : Présélection sur dossier, puis entretien. En 2022, le dossier comptait pour 60 % et l'oral pour 40 %.
- [ ] [Université Cadi Ayyad : brochure du cycle de licence en éducation 2022-2023 (PDF)](https://www.uca.ma/public/files/docs/site-163-3987ccc1deb9bd7262436ca6923e6b61-371313667.pdf)
  - epreuves : Étude du dossier, Entretien oral
  - modalites : Présélection sur dossier, puis entretien. En 2022, le dossier comptait pour 60 % et l'oral pour 40 %.

### TAFEM, le concours des ENCG

- [ ] [ENCG Casablanca : avis aux candidats TAFEM 2026 (PDF)](https://encgcasa.ma/documents/516/avis_aux_candidats_TAFEM_2026.pdf)
  - sessions / etapes / debut : 2026-07-20
  - sessions / etapes / fin : 2026-07-20
- [ ] [ENCG Marrakech : conditions d'accès, TAFEM et TAFSEM (PDF)](https://www.uca.ma/public/files/docs/site-158-4ea1895e76441128dd0a323af0766bf2-452054704.pdf)
  - epreuves : QCM d'aptitudes
  - modalites : Pré-candidature en ligne, présélection sur les notes du bac (75 % national, 25 % régional), puis épreuve écrite.

## Métiers

### Avocat

- [ ] [Loi 66.23 sur la profession d'avocat, en arabe (ministère de la Justice)](https://adala.justice.gov.ma/api/uploads/2026/09/22/%D8%B8%D9%87%D9%8A%D8%B1%20%D8%B4%D8%B1%D9%8A%D9%81%20%D8%B1%D9%82%D9%85%201.26.75%20%D8%A8%D8%AA%D9%86%D9%81%D9%8A%D8%B0%20%D8%A7%D9%84%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B1%D9%82%D9%85%2066.23%20%D8%A7%D9%84%D9%85%D8%AA%D8%B9%D9%84%D9%82%20%D8%A8%D8%AA%D9%86%D8%B8%D9%8A%D9%85%20%D9%85%D9%87%D9%86%D8%A9%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%85%D8%A7%D8%A9-1790070416475.pdf)
  - quotidien : Plaider et représenter ses clients devant les tribunaux, Donner des conseils juridiques, Rédiger des actes, Aider à trouver un accord par la conciliation ou la médiation
  - qualites : Indépendance, Respect du secret professionnel, Envie de continuer à se former
  - debouches : Profession libre : seul, en association, en société d'avocats ou comme collaborateur dans un cabinet.
  - bon a savoir : La loi a changé en 2026 : il faut maintenant un master en droit pour passer le concours, et avoir entre 21 et 45 ans.
  - etudes : Master en droit, concours d'accès à l'Institut de formation des avocats, un an de formation, puis 24 mois de stage.

### Conseiller commercial

- [ ] [Al Omrane Tanger-Tétouan-Al Hoceïma : poste en conseil commercial](https://www.alomrane.gov.ma/Carrieres/Avis-de-recrutement-01-conseiller-commercial-h-f-a-la-societe-al-omrane-tanger-tetouan-al-hoceima)
  - quotidien : Chercher de nouveaux clients, Présenter et vendre les produits, Gérer un portefeuille de clients, Assurer le suivi après la vente
  - qualites : Écoute et communication, Force de persuasion, Réactivité, Respect des engagements, Sens des responsabilités
  - bon a savoir : Le travail suit des objectifs de vente. Al Omrane demandait aussi 2 ans d'expérience et d'accepter de changer de ville.
  - etudes : Bac+2 ou Bac+3 en commerce, marketing ou gestion, pour ce poste.
- [ ] [EST Agadir : DUT Techniques de management](https://www.esta.ac.ma/?page_id=121)
  - debouches : Entreprises qui vendent des produits ou des services, dans le public ou le privé.

### Conseiller en orientation

- [ ] [Décret 2.24.140, statut du personnel de l'Éducation nationale, en arabe (PDF)](https://mmsp.gov.ma/sites/default/files/publications/Decret_N_2-24-140_29022024.pdf)
  - quotidien : Suivre le parcours et le projet personnel des élèves, Informer les élèves et les familles sur les études et les métiers, Participer au suivi des résultats, Encadrer des activités liées à l'orientation
  - debouches : Fonction publique, au ministère de l'Éducation nationale.
  - etudes : Devenir d'abord enseignant ou spécialiste de l'éducation, puis réussir le concours du Centre d'orientation et de planification de l'éducation, à Rabat.
- [ ] [Centre d'orientation et de planification de l'éducation : accès (en arabe)](https://cope.ma/%D8%A7%D9%84%D9%88%D9%84%D9%88%D8%AC-%D8%A7%D9%84%D9%89-%D8%A7%D9%84%D9%85%D8%B1%D9%83%D8%B2/)
  - bon a savoir : Ce n'est pas un premier métier : l'accès au centre de formation demande au moins six ans de service dans l'Éducation nationale.
  - etudes : Devenir d'abord enseignant ou spécialiste de l'éducation, puis réussir le concours du Centre d'orientation et de planification de l'éducation, à Rabat.

### Enseignant-chercheur

- [ ] [Décret 2-23-545, statut des enseignants-chercheurs (en arabe)](https://bdj.mmsp.gov.ma/Ar/Document/10585-D%C3%A9cret-n-2-23-545-du-15-moharrem-1445-2-ao%C3%BBt-202.aspx)
  - quotidien : Donner des cours et des travaux pratiques, Mener des recherches et publier les résultats, Encadrer des thèses et des projets de fin d'études, Évaluer et conseiller les étudiants
  - debouches : Universités et autres établissements d'enseignement supérieur.
  - bon a savoir : On commence comme maître de conférences, avec 2 ans de stage avant la titularisation. La limite d'âge à l'entrée est de 45 ans.
  - etudes : Doctorat, puis concours de recrutement.

### Expert-comptable

- [ ] [Code des devoirs professionnels des experts-comptables, décret 2-18-454 (ministère de la Justice)](https://adala.justice.gov.ma/api/uploads/2025/10/23/D%C3%A9cret%20n%C2%B0%202-18-454%20rendant%20applicable%20le%20Code%20des%20devoirs%20professionnels%20de%20l'Ordre%20des%20experts%20comptables-1761228797433.pdf)
  - quotidien : Vérifier que les comptes d'une entreprise sont réguliers et sincères, Donner une opinion écrite sur des comptes, Conseiller sur des questions fiscales, juridiques ou d'organisation, Réaliser des missions demandées par la justice
  - qualites : Intégrité, Objectivité, Rigueur et soin, Indépendance, Discrétion
  - debouches : À son compte, en société d'expertise ou comme salarié d'un cabinet.
- [ ] [Groupe ISCAE : cycle d'expertise comptable](https://www.groupeiscae.ma/?p=431)
  - bon a savoir : Pour certifier les comptes d'une société, il faut être inscrit à l'Ordre des experts-comptables.
  - etudes : Diplôme national d'expert-comptable : après un diplôme de gestion admis (ISCAE ou ENCG par exemple), concours, 3 à 6 ans de cycle, stage de 3 ans et mémoire.

### Huissier de justice

- [ ] [Ministère de la Justice : les huissiers de justice (en arabe)](https://justice.gov.ma/%D8%A7%D9%84%D9%85%D9%81%D9%88%D8%B6%D9%88%D9%86-%D8%A7%D9%84%D9%82%D8%B6%D8%A7%D8%A6%D9%8A%D9%88%D9%86/)
  - quotidien : Remettre des convocations et des actes de justice, Faire des constats sur place, sans donner son avis, Faire exécuter les décisions des tribunaux, Rédiger des procès-verbaux, par exemple de ventes aux enchères
  - debouches : Profession judiciaire, exercée sous le contrôle du président du tribunal de première instance.
  - bon a savoir : On ne peut pas exercer en même temps un commerce, un emploi salarié ou un métier comme avocat ou notaire, sauf exceptions.
  - etudes : Licence en droit ou en charia, concours (entre 21 et 45 ans), stage, puis examen de fin de stage.

### Magistrat

- [ ] [Loi organique 106-13 sur le statut des magistrats (ministère de la Justice)](https://adala.justice.gov.ma/api/uploads/2024/12/20/Dahir%20n%C2%B0%201-16-41%20portant%20promulgation%20de%20la%20loi%20organique%20n%C2%B0%20106-13%20portant%20statut%20des%20magistrats-1734703993053.pdf)
  - quotidien : Au siège : appliquer la loi de façon impartiale et rendre des décisions, Au parquet : veiller à l'application de la loi, Travailler dans un tribunal, une cour d'appel ou à la Cour de cassation, Continuer à se former pendant toute la carrière
  - qualites : Impartialité, Indépendance, Intégrité, Réserve
  - debouches : Tribunaux, cours d'appel et Cour de cassation, au siège ou au parquet.
  - bon a savoir : Un magistrat ne peut pas adhérer à un parti politique ou à un syndicat, ni avoir une autre activité professionnelle.
  - etudes : Diplôme universitaire, concours des attachés de justice (45 ans au maximum), formation à l'Institut supérieur de la magistrature, puis examen final.
- [ ] [Institut supérieur de la magistrature : règlement intérieur (PDF)](https://ism.ma/wp-content/uploads/2023/01/reglement_fr.pdf)
  - etudes : Diplôme universitaire, concours des attachés de justice (45 ans au maximum), formation à l'Institut supérieur de la magistrature, puis examen final.

### Notaire

- [ ] [Loi 32.09 sur la profession de notaire, en arabe (ministère de la Justice)](https://adala.justice.gov.ma/api/uploads/2024/12/09/%D8%B8%D9%87%D9%8A%D8%B1%20%D8%B4%D8%B1%D9%8A%D9%81%201.11.179%20%D8%A8%D8%AA%D9%86%D9%81%D9%8A%D8%B0%20%D8%A7%D9%84%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B1%D9%82%D9%85%2032.09%20%D8%A7%D9%84%D9%85%D8%AA%D8%B9%D9%84%D9%82%20%D8%A8%D8%AA%D9%86%D8%B8%D9%8A%D9%85%20%D9%85%D9%87%D9%86%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D8%AB%D9%8A%D9%82-1733737983421.pdf)
  - quotidien : Recevoir et rédiger des actes officiels, Vérifier l'identité des parties et les documents, Expliquer aux parties les effets de leur signature, Conserver les originaux et délivrer des copies
  - qualites : Probité, Impartialité, Respect du secret professionnel, Rigueur
  - debouches : Profession libérale, seul ou en association avec d'autres notaires.
  - bon a savoir : Le notaire est responsable de ses erreurs et doit avoir une assurance. Il ne peut pas exercer un commerce en même temps.
  - etudes : Licence en droit, concours (entre 23 et 45 ans), un an à l'institut du notariat, puis trois ans de stage et un examen professionnel.
- [ ] [Ministère de la Justice : les notaires (en arabe)](https://justice.gov.ma/%D8%A7%D9%84%D9%85%D9%88%D8%AB%D9%82%D9%88%D9%86/)
  - etudes : Licence en droit, concours (entre 23 et 45 ans), un an à l'institut du notariat, puis trois ans de stage et un examen professionnel.

### Professeur au collège ou au lycée

- [ ] [Décret 2.24.140, statut du personnel de l'Éducation nationale, en arabe (PDF)](https://mmsp.gov.ma/sites/default/files/publications/Decret_N_2-24-140_29022024.pdf)
  - quotidien : Enseigner une matière, comme la physique-chimie, Évaluer le travail des élèves, Participer à l'organisation des examens scolaires
- [ ] [ESEF Agadir : licence d'éducation, physique et chimie](https://esef.uiz.ac.ma/en/education-license-secondary-teaching-physics-and-chemistry/)
  - qualites : Maîtrise de sa matière, Communication, Animation d'une classe, Autonomie
  - debouches : Collèges et lycées, publics ou privés. L'agrégation est possible ensuite, après deux ans de préparation.
- [ ] [Décret 2-11-672 sur les CRMEF, version 2024, en arabe (PDF)](https://crmef-ms.ac.ma/uploads/textes-reglementaires/decret-2-11-672-crmef-consolide-2024.pdf)
  - debouches : Collèges et lycées, publics ou privés. L'agrégation est possible ensuite, après deux ans de préparation.
  - bon a savoir : On ne devient pas enseignant juste après la licence : il faut réussir un concours, puis suivre une année de formation dans un centre régional (CRMEF), avec des stages.
  - etudes : Licence d'éducation ou autre licence, concours, puis un an de formation dans un centre régional (CRMEF). En 2025, il fallait avoir 35 ans au maximum.
- [ ] [Maroc.ma : concours des enseignants, session de novembre 2025 (en arabe)](https://maroc.ma/ar/%D8%A7%D9%84%D8%A3%D8%AE%D8%A8%D8%A7%D8%B1/%D9%81%D8%AA%D8%AD-%D8%A8%D8%A7%D8%A8-%D8%A7%D9%84%D8%AA%D8%B1%D8%B4%D9%8A%D8%AD-%D9%84%D9%85%D8%A8%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA-%D9%88%D9%84%D9%88%D8%AC-%D8%B3%D9%84%D9%83-%D8%AA%D8%A3%D9%87%D9%8A%D9%84-%D8%A3%D8%B7%D8%B1-%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%B3-%D8%A8%D8%B1%D8%B3%D9%85-%D8%AF%D9%88%D8%B1%D8%A9-%D9%86%D9%88%D9%86%D8%A8%D8%B1-2025)
  - etudes : Licence d'éducation ou autre licence, concours, puis un an de formation dans un centre régional (CRMEF). En 2025, il fallait avoir 35 ans au maximum.

### Professeur du primaire

- [ ] [Décret 2.24.140, statut du personnel de l'Éducation nationale, en arabe (PDF)](https://mmsp.gov.ma/sites/default/files/publications/Decret_N_2-24-140_29022024.pdf)
  - quotidien : Faire la classe dans plusieurs matières, Évaluer les progrès des élèves, Participer à l'organisation des examens scolaires
- [ ] [ESEF Agadir : licence d'éducation, enseignement primaire](https://esef.uiz.ac.ma/en/education-license-primary-teaching-primary-education/)
  - quotidien : Faire la classe dans plusieurs matières, Évaluer les progrès des élèves, Participer à l'organisation des examens scolaires
  - qualites : Aisance dans plusieurs matières, Capacité à s'adapter, Sens de l'éthique
  - debouches : Écoles primaires publiques ou privées.
- [ ] [Décret 2-11-672 sur les CRMEF, version 2024, en arabe (PDF)](https://crmef-ms.ac.ma/uploads/textes-reglementaires/decret-2-11-672-crmef-consolide-2024.pdf)
  - bon a savoir : On ne devient pas enseignant juste après la licence : il faut réussir un concours, puis suivre une année de formation dans un centre régional (CRMEF), avec des stages.
  - etudes : Licence d'éducation ou autre licence, concours, puis un an de formation dans un centre régional (CRMEF). En 2025, il fallait avoir 35 ans au maximum.
- [ ] [Maroc.ma : concours des enseignants, session de novembre 2025 (en arabe)](https://maroc.ma/ar/%D8%A7%D9%84%D8%A3%D8%AE%D8%A8%D8%A7%D8%B1/%D9%81%D8%AA%D8%AD-%D8%A8%D8%A7%D8%A8-%D8%A7%D9%84%D8%AA%D8%B1%D8%B4%D9%8A%D8%AD-%D9%84%D9%85%D8%A8%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA-%D9%88%D9%84%D9%88%D8%AC-%D8%B3%D9%84%D9%83-%D8%AA%D8%A3%D9%87%D9%8A%D9%84-%D8%A3%D8%B7%D8%B1-%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%B3-%D8%A8%D8%B1%D8%B3%D9%85-%D8%AF%D9%88%D8%B1%D8%A9-%D9%86%D9%88%D9%86%D8%A8%D8%B1-2025)
  - etudes : Licence d'éducation ou autre licence, concours, puis un an de formation dans un centre régional (CRMEF). En 2025, il fallait avoir 35 ans au maximum.

### Responsable marketing

- [ ] [Al Omrane Marrakech-Safi : poste en direction commerciale et marketing](https://alomrane.gov.ma/Carrieres/01-directeur-commercial-et-marketing-a-la-societe-al-omrane-marrakech-safi)
  - quotidien : Suivre le marché et les concurrents, Piloter des études marketing, Préparer et évaluer des actions de promotion, Animer une équipe et suivre les résultats
  - qualites : Aisance dans les relations, Écoute, Créativité, Capacités d'analyse et de synthèse, Force de persuasion
  - debouches : Entreprises publiques ou privées. Al Omrane, par exemple, recrute dans ce domaine.
  - bon a savoir : C'est un poste à responsabilité : pour la direction, Al Omrane demandait 10 ans d'expérience. On commence donc par un poste plus junior.
  - etudes : Pour ce poste de direction, Bac+4 au minimum en commerce ou marketing. Les ENCG ont une option Marketing et action commerciale.
- [ ] [ENCG Settat : formation initiale](https://encg-settat.ma/formation-initiale)
  - etudes : Pour ce poste de direction, Bac+4 au minimum en commerce ou marketing. Les ENCG ont une option Marketing et action commerciale.

## Domaines

### Droit

- [ ] [FSJES Souissi : guide 2019-2020 (PDF)](https://www.um5.ac.ma/um5/sites/default/files/docs/academique/Livret%20FSJES-Souissi.pdf)
  - etudes : Une culture juridique générale, la méthode de recherche et les langues. En arabe, la spécialisation commence au cinquième semestre.
  - debouches : Administrations et collectivités locales, professions juridiques et judiciaires, entreprises, ou poursuite en master.
- [ ] [FSJES Salé : licence de droit en français (PDF)](https://fsjes-sale.um5.ac.ma/sites/default/files/Droit%20en%20fran%C3%A7ait.pdf)
  - idee recue : Ce n'est pas réservé aux bacs littéraires : à Salé, la licence de droit en français accepte toutes les séries.

### Enseignement

- [ ] [ESEF Agadir : licence d'éducation, sciences de la vie et de la Terre](https://esef.uiz.ac.ma/en/education-license-secondary-teaching-life-and-earth-sciences/)
  - etudes : La matière à enseigner, les sciences de l'éducation, la didactique, l'animation de classe et la déontologie du métier.
  - debouches : Enseignement dans le public ou le privé, autres concours liés à l'éducation, ou poursuite en master.
- [ ] [Décret 2-11-672 sur les CRMEF, version 2024, en arabe (PDF)](https://crmef-ms.ac.ma/uploads/textes-reglementaires/decret-2-11-672-crmef-consolide-2024.pdf)
  - idee recue : La licence d'éducation ne suffit pas pour enseigner dans le public : il faut ensuite un concours et un an de formation.
