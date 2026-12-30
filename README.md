# Mon Orientation

Application pour découvrir les domaines, les métiers, les écoles et les concours après le bac au Maroc.
Elle s'installe sur le téléphone et fonctionne hors ligne.

## Lancer l'application

Node 22.12 ou plus récent est nécessaire.

```sh
npm install
npm run dev      # version de travail
npm run build    # contrôle les fiches, puis construit dist/
```

Chaque envoi sur `main` contrôle les fiches et met le site en ligne. Si une fiche contient une erreur, la version précédente reste en place.

Dans les réglages du dépôt, **Settings > Pages > Source** doit être sur **GitHub Actions**.

## Ajouter ou mettre à jour une fiche

Les fiches sont dans `data/`, un fichier par fiche :

| Dossier | Contenu |
| --- | --- |
| `data/domaines/` | Domaines |
| `data/metiers/` | Métiers |
| `data/ecoles/` | Écoles |
| `data/reseaux/` | Réseaux d'écoles (FST…) : les informations communes, écrites une seule fois |
| `data/concours/` | Concours et leurs sessions |

1. Copier une fiche existante du même dossier.
2. Donner au fichier le nom de l'`id`, par exemple `ensa-agadir.json` pour `"id": "ensa-agadir"`. Ne plus changer cet `id` ensuite : les listes enregistrées sur les téléphones l'utilisent.
3. Remplir les champs. Une nouvelle ville va d'abord dans `data/villes.json`, un nouveau type dans `data/types-etablissement.json`.
4. Lancer `npm run catalogue`. La commande signale les erreurs et met à jour `LIENS_A_VERIFIER.md`.

### Une école qui fait partie d'un réseau : la fiche courte

Le réseau (`data/reseaux/fst.json` sert de modèle) porte les informations communes : accès, formations, frais. L'école garde une fiche courte (modèles : `fst-taourirt.json`, `fst-guelmim.json`) :

- `"reseau": "fst"`, avec le même `type` que le réseau ;
- obligatoires : `id`, `nom`, `sigle`, `type`, `secteur`, `ville`, `presentation`, `lien_officiel`, `coordonnees`, `image`, `sources` et la vérification ;
- facultatifs, repris du réseau s'ils sont absents : `domaines`, `pour_qui`, `acces` (en entier ou champ par champ), `formations`, `frais`.

Les sources citées par une information commune sont ajoutées toutes seules à la fiche de l'école. Un concours commun à tout un réseau s'écrit une fois, avec `"reseaux": ["ensa"]` dans la fiche concours : chaque nouvelle école du réseau y est reliée sans modifier ce fichier.

### La voie d'une école

`voie` est obligatoire (dans la fiche du réseau, ou dans celle d'une école sans réseau) : `prepa-grandes-ecoles`, `concours-apres-bac` ou `universite`. Elle décrit comment on entre dans l'école, jamais une opinion sur sa qualité. `voie_secondaire` est facultatif, pour une école qui a deux entrées (ISCAE). Les textes des voies sont dans `data/voies.json`, avec une source pour chaque phrase de « Ce que ça ouvre ».

L'ordre des voies est celui du parcours. Dans une voie, les écoles sont par ordre alphabétique. Ne jamais afficher de rang, d'étoiles de notation, ni les mots « top » ou « meilleures écoles ».

### Une école privée reconnue par l'État

`reconnu_etat` (`oui` ou `non`) est réservé aux écoles de secteur `privé`. C'est une information sourcée : citer le décret dans `note`, avec la dernière année couverte, car la reconnaissance est accordée pour une durée limitée. Sans ce champ, la fiche affiche « À vérifier ». Avec `oui`, la mention « Reconnu par l'État » apparaît sur la fiche, dans les listes, sur la carte et dans le comparateur.

### L'historique des seuils

`data/seuils.json` contient les seuils de présélection des années passées, un bloc par concours, relié aux fiches par `reseaux` ou `ecoles`. Les fiches affichent la série Sciences physiques (`pc`, ou `toutes` quand le seuil est le même pour tous les bacs).

- `valeur` : `{ "min": 14, "max": 14 }`. Deux nombres différents quand les sources ne sont pas d'accord.
- Une année sans valeur trouvée est absente : le tableau affiche un tiret.
- `annee_attendue` : la colonne « En attente ». Quand les seuils sortent, ajouter la valeur dans `series`, puis augmenter cette année d'un an.
- `calcul` : `national-regional` (75 % et 25 %), `national` (ENA Meknès) ou `moyenne-bac` (moyenne générale du bac).
- `sans_seuil` : écoles qui sélectionnent sur les notes sans publier de seuil.

### Le calculateur

`/calculateur` calcule la note de présélection (75 % examen national, 25 % examen régional) et la compare au dernier seuil connu. Les formules sont dans `src/modele/preselection.ts`. Rien n'est envoyé : la série et les deux notes sont dans le suivi local, effaçables dans Réglages.

- ENA Meknès : examen national seul. ISIC et ISITT : moyenne générale du bac, donc sans comparaison.
- Licence d'éducation : coefficients de `licence_education` dans `data/seuils.json`.
- CPGE : exclues, avec l'explication de leur formule.

### Ce qu'affiche la fiche école

Dans l'ordre : l'en-tête, l'encadré « En bref », les sections à ouvrir, la mini-carte, puis les sources (officielles d'abord). Trois informations facultatives complètent l'encadré et les conditions ; absentes, elles s'affichent « À vérifier » :

- `adresse`, juste après `lien_officiel` ;
- `telephone`, écrit `"0524 43 47 45"` ;
- `acces.age`, la limite d'âge, qui peut aussi être écrite une fois dans le réseau.

Une école sans adresse connue peut être placée au centre-ville, avec `"approximative": true` à côté de `lat` et `lon` : la carte et la fiche l'indiquent. Deux écoles au même point sont écartées toutes seules sur la carte.

### Les filières d'une école

Des listes facultatives alimentent le filtre « Spécialité » et la mini-fiche de la carte : `troncs_communs`, `dut`, `filieres` (cas général : CPGE, ENCG, facultés de médecine…), `licences`, `bachelors`, `cycles_ingenieur`.

```json
"cycles_ingenieur": [
  { "nom": "Géoinformation", "specialites": ["geomatique"], "places": 35, "annee": "2026-2027", "acces": "après bac+2", "sources": ["fstt-concours"] }
]
```

- `nom` : l'intitulé de l'école, sans sigle.
- `specialites` : un ou plusieurs `id` de `data/specialites.json`, la liste commune à toutes les écoles.
- `places` : `null` si aucune source ne donne le nombre.
- `acces` : facultatif, `"après le bac"`, `"après bac+2"` ou `"après bac+3"`.

`acces.niveaux`, avec les mêmes valeurs, indique à quel moment on peut entrer dans l'école : le filtre « Moment d'entrée » s'en sert.

### Les informations sourcées

Les seuils, frais, dates, durées et conditions s'écrivent ainsi :

```json
"frais": { "valeur": null, "annee": null, "sources": [] }
```

- `valeur` : `null` tant qu'aucune source officielle ne donne l'information. L'application affiche « À vérifier ».
- `annee` : l'année concernée, par exemple `"2026-2027"`, ou `null` si la source ne la précise pas.
- `sources` : les `id` des sources de la fiche qui donnent cette valeur.
- `note` : facultatif, une précision affichée sous la valeur.

Les sources sont des sites officiels marocains, avec `"officielle": true` : tous les sites en `.ac.ma` et `.gov.ma`, et les autres sites en `.ma` de la liste `officiels` dans `src/modele/sources.ts`. Un site en `.ma` absent de la liste est refusé, car un média peut aussi avoir une adresse en `.ma` : vérifier qui le publie, puis l'ajouter. Les exceptions portent `"officielle": false` et sont dans le même fichier :

- **Sources secondaires** (9rayti, Tawjihnet, Tawjih.pro, Etudiant.ma, Moutamadris, Dreamjob, Orientation-Chabab, Le Matin, Médias24) et **universités privées** (UIR, UPF, UPM) : en complément seulement. L'application affiche « Source secondaire », et la fiche reste « à vérifier » tant qu'une valeur ne repose que sur elles.
- **OpenStreetMap, Wikidata et Google Maps** : pour la position des écoles seulement.

Le répertoire de l'AMCI vise les candidats étrangers : il est refusé pour l'accès, les épreuves et le déroulement des concours. Toujours distinguer l'accès après le bac et l'accès après bac+2 (CPGE, année préparatoire…).

Une valeur est refusée si aucune de ses sources n'a été consultée. Sans équivalent marocain, laisser `null`. Une source a `"consulte_le": null` tant que sa page n'a pas été ouverte.

### Où écrire les liens entre fiches

Chaque lien est écrit une seule fois. L'application calcule le sens inverse.

| Lien | Où l'écrire |
| --- | --- |
| Métier et domaine | `domaines` dans la fiche métier |
| École et domaine | `domaines` dans la fiche école |
| École et métier | `metiers` dans une formation de la fiche école |
| Concours et école | `ecoles` ou `reseaux` dans la fiche concours |
| École et réseau | `reseau` dans la fiche école |

### Les rubriques simples

Pour une élève ou un élève de terminale qui ne connaît pas les études supérieures : phrases courtes, mots simples, exemples concrets. Ces champs sont facultatifs, une rubrique absente ne s'affiche pas. La fiche `infirmier` sert de modèle.

| Champ | Fiches | Contenu |
| --- | --- | --- |
| `en_gros` | toutes | « En gros, c'est quoi ? » : 2 ou 3 phrases, 450 caractères au plus |
| `annees_etudes` | métiers | Années après le bac, sourcées : `{ "valeur": { "min": 3, "max": 5 }, ... }` |
| `journee_type` | métiers | « Une journée type » : au moins 3 moments, `{ "moment": "Le matin", "texte": "..." }` |
| `a_aimer` | métiers | « Ce qu'il faut aimer » : au moins 2 éléments |

`journee_type` et `a_aimer` sont des exemples rédigés, sans source : l'application affiche toujours « Exemple, à titre indicatif ». Toutes les autres informations viennent de sources marocaines.

### Le glossaire et la page « Comment ça marche après le bac »

- `data/glossaire.json` : chaque mot a une `definition` et des `formes`, les écritures reconnues dans les fiches. Le mot devient alors cliquable tout seul, une fois par paragraphe. Un sigle n'est reconnu qu'en majuscules : « est » n'ouvre pas « EST ».
- `data/apres-bac.json` : les grandes voies, la durée des diplômes et les étapes d'inscription.

## Traduire en arabe

L'interface est dans `src/langue/ar.ts` : le texte français sert de clé, et un texte oublié bloque la construction. Le contenu est dans `data/ar/`, avec les mêmes noms de fichiers que dans `data/`.

1. Créer `data/ar/metiers/urbaniste.json` pour traduire `data/metiers/urbaniste.json`. Modèle : `data/ar/metiers/infirmier.json`.
2. N'écrire que les textes. Les nombres, dates, liens et sources viennent toujours de la fiche française. Une information sourcée s'écrit `"etudes": { "valeur": "...", "note": "..." }`.
3. Lancer `npm run catalogue`. Un champ absent reste en français et la fiche porte une mention. Une liste qui n'a pas le même nombre d'éléments qu'en français est signalée et reste en français.

Après une modification du français, corriger aussi le fichier arabe : l'application ne peut pas deviner qu'un texte traduit a vieilli.

Arabe standard simple, sans tournure qui suppose un genre : « إضافة » plutôt que « أضف » ou « أضيفي ». Les écritures arabes des mots du glossaire sont dans `data/ar/glossaire-formes.json`.

## Travailler à plusieurs en même temps

Chaque lot ne touche que ses propres fiches, dans `data/<dossier>/` et `data/ar/<dossier>/`. Les villes, les types et les spécialités des prochains réseaux (CPGE, ENSA, EST, ENCG, FMP, ISPITS) sont déjà dans les fichiers communs. Les fichiers communs (`src/`, `scripts/`, `data/*.json`, `data/ar/*.json`, `data/points-a-regarder.md`, README) se modifient à part, dans un seul lot. `LIENS_A_VERIFIER.md` est regénéré à chaque construction : ne pas l'inclure dans un lot, le regénérer après la fusion.

## Vérifier une fiche

1. Ouvrir `LIENS_A_VERIFIER.md` : sous chaque lien figurent les informations à contrôler. Les points à regarder en premier viennent de `data/points-a-regarder.md`, à modifier à la main.
2. Si tout est juste, modifier deux lignes dans la fiche :

   ```json
   "statut_verification": "vérifié",
   "verifie_le": "2026-12-24"
   ```

3. Si une donnée sourcée change plus tard, remettre `"à vérifier"` et `null`.

### Dates des concours

Chaque session porte son `annee`. Dès que toutes ses dates sont passées, l'application affiche « Dates 2026, à titre indicatif ». Pour la session suivante, ajouter une entrée dans `sessions` sans effacer l'ancienne.

## Carte

Le fond de carte vient d'[OpenFreeMap](https://openfreemap.org), avec les données d'OpenStreetMap. Son adresse est dans `src/modele/reglages.ts`. Sans connexion, la liste filtrée des écoles remplace la carte.

## Questionnaire

`data/questionnaire.json` contient les questions. Chaque réponse cite les domaines qu'elle suggère et une `raison`, qui complète « Tu as dit… ». Une question `"sens": "rebute"` n'écarte aucun domaine : elle ajoute seulement un point à regarder. Ne pas changer l'`id` d'une réponse, il est enregistré sur le téléphone. Chaque domaine doit être suggéré par au moins une réponse.

## Images

Uniquement des images libres de droits (Unsplash, Pexels, Wikimedia), placées dans `public/images/` et décrites dans la fiche :

```json
"image": {
  "fichier": "nom-du-fichier.jpg",
  "alt": "Description de la photo",
  "auteur": "Nom de l'auteur",
  "licence": "CC BY-SA 4.0",
  "url_source": "https://commons.wikimedia.org/..."
}
```

## Code

- `src/modele/` : schémas des fiches et recherche
- `src/langue/` : choix de la langue et interface en arabe
- `src/suivi/` : liste, notes et cases cochées, enregistrées dans le `localStorage`
- `src/composants/`, `src/pages/` : interface
- `scripts/construire-catalogue.ts` : contrôle et assemblage des fiches
