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
| `data/concours/` | Concours et leurs sessions |

1. Copier une fiche existante du même dossier.
2. Donner au fichier le nom de l'`id`, par exemple `ensa-agadir.json` pour `"id": "ensa-agadir"`. Ne plus changer cet `id` ensuite : les listes enregistrées sur les téléphones l'utilisent.
3. Remplir les champs. Une nouvelle ville va d'abord dans `data/villes.json`, un nouveau type dans `data/types-etablissement.json`.
4. Lancer `npm run catalogue`. La commande signale les erreurs et met à jour `LIENS_A_VERIFIER.md`.

### Les informations sourcées

Les seuils, frais, dates, durées et conditions s'écrivent ainsi :

```json
"frais": { "valeur": null, "annee": null, "sources": [] }
```

- `valeur` : `null` tant qu'aucune source officielle ne donne l'information. L'application affiche « À vérifier ».
- `annee` : l'année concernée, par exemple `"2026-2027"`, ou `null` si la source ne la précise pas.
- `sources` : les `id` des sources de la fiche qui donnent cette valeur.
- `note` : facultatif, une précision affichée sous la valeur.

Toutes les sources sont des sites officiels marocains (`.ac.ma`, `.gov.ma`, `.ma`) : une autre adresse est refusée. Seule exception : OpenStreetMap, avec `"officielle": false`, pour la position des écoles. Une valeur est refusée si aucune de ses sources n'a été consultée. Sans équivalent marocain, laisser `null`. Une source a `"consulte_le": null` tant que sa page n'a pas été ouverte.

### Où écrire les liens entre fiches

Chaque lien est écrit une seule fois. L'application calcule le sens inverse.

| Lien | Où l'écrire |
| --- | --- |
| Métier et domaine | `domaines` dans la fiche métier |
| École et domaine | `domaines` dans la fiche école |
| École et métier | `metiers` dans une formation de la fiche école |
| Concours et école | `ecoles` dans la fiche concours |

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
- `src/suivi/` : liste, notes et cases cochées, enregistrées dans le `localStorage`
- `src/composants/`, `src/pages/` : interface
- `scripts/construire-catalogue.ts` : contrôle et assemblage des fiches
