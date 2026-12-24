import { ArrowDown, ArrowUp, ArrowUpDown, Star } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router';
import { AVerifier, Bientot, Retour, Titre } from '../composants/base.tsx';
import { Filtres } from '../composants/Filtres.tsx';
import { types, villes } from '../modele/catalogue.ts';
import { avecConcours, filtrer } from '../modele/filtres.ts';
import type { Ecole, Info } from '../modele/schemas.ts';
import { ajouterEcole, retirerEcole, useSuivi } from '../suivi/suivi.ts';

type Valeur = string | number | null;
type Colonne = { id: string; nom: string; tri?: (e: Ecole) => Valeur; afficher: (e: Ecole) => ReactNode };

const texte = (info: Info<string>) =>
  info.valeur === null ? <AVerifier /> : <>{info.valeur}{info.annee && <span className="block text-doux">Pour {info.annee}</span>}</>;

const durees = (e: Ecole) => e.formations.flatMap((f) => f.duree_annees.valeur ?? []);

const colonnes: Colonne[] = [
  { id: 'nom', nom: 'École', tri: (e) => e.sigle ?? e.nom, afficher: (e) => e.sigle ?? e.nom },
  { id: 'type', nom: 'Type', tri: (e) => types.get(e.type)?.nom ?? null, afficher: (e) => types.get(e.type)?.nom },
  { id: 'ville', nom: 'Ville', tri: (e) => villes.get(e.ville)?.nom ?? null, afficher: (e) => villes.get(e.ville)?.nom },
  { id: 'secteur', nom: 'Secteur', tri: (e) => e.secteur, afficher: (e) => <span className="block first-letter:uppercase">{e.secteur}</span> },
  {
    id: 'duree',
    nom: 'Durée',
    tri: (e) => (durees(e).length ? Math.min(...durees(e)) : null),
    afficher: (e) => {
      const d = durees(e);
      if (!d.length) return <AVerifier />;
      const [min, max] = [Math.min(...d), Math.max(...d)];
      return min === max ? `${min} ans` : `${min} à ${max} ans`;
    },
  },
  {
    id: 'diplome',
    nom: 'Diplôme',
    afficher: (e) => (
      <ul className="grid gap-1">
        {e.formations.map((f) => <li key={f.nom}>{f.diplome.valeur ?? <AVerifier />}</li>)}
      </ul>
    ),
  },
  {
    id: 'bac',
    nom: 'Bac Sciences Physiques',
    tri: (e) => e.acces.bac_sciences_physiques.valeur,
    afficher: (e) => {
      const v = e.acces.bac_sciences_physiques.valeur;
      return v ? <span className="block first-letter:uppercase">{v}</span> : <AVerifier />;
    },
  },
  {
    id: 'concours',
    nom: 'Concours',
    tri: (e) => ({ true: 'Avec', false: 'Sans', null: null })[String(avecConcours(e)) as 'true' | 'false' | 'null'],
    afficher: (e) => ({ true: 'Avec', false: 'Sans', null: <AVerifier /> })[String(avecConcours(e)) as 'true' | 'false' | 'null'],
  },
  { id: 'seuil', nom: 'Seuil', afficher: (e) => texte(e.acces.seuil) },
  { id: 'frais', nom: 'Frais', afficher: (e) => texte(e.frais) },
];

function trier(liste: Ecole[], colonne: Colonne | undefined, sens: number) {
  const cle = colonne?.tri;
  if (!cle) return liste;
  return [...liste].sort((a, b) => {
    const [x, y] = [cle(a), cle(b)];
    // Les valeurs « à vérifier » restent en bas, quel que soit le sens.
    if (x === null || y === null) return x === y ? 0 : x === null ? 1 : -1;
    return sens * (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'fr'));
  });
}

export function Comparateur() {
  const [p, changer] = useSearchParams();
  const suivi = useSuivi();
  const tri = p.get('tri') ?? 'nom';
  const decroissant = p.get('sens') === 'desc';
  const liste = trier(filtrer(p, suivi), colonnes.find((c) => c.id === tri), decroissant ? -1 : 1);

  const trierPar = (id: string) => {
    const q = new URLSearchParams(p);
    q.set('tri', id);
    if (tri === id && !decroissant) q.set('sens', 'desc');
    else q.delete('sens');
    changer(q, { replace: true });
  };

  return (
    <>
      <div className="bg-majorelle px-5 py-1 text-white"><Retour /></div>
      <Titre sous="Touche le titre d'une colonne pour trier. Fais glisser le tableau pour voir la suite.">Comparer les écoles</Titre>
      <Filtres resultats={liste.length} />
      {liste.length === 0 ? (
        <div className="px-5"><Bientot>Aucune école ne correspond à ces filtres.</Bientot></div>
      ) : (
        <div role="region" aria-label="Tableau des écoles" tabIndex={0} className="overflow-x-auto border-y border-trait bg-white">
          <table className="w-max text-left text-sm">
            <thead>
              <tr>
                {colonnes.map((c, i) => {
                  const actif = tri === c.id;
                  const Fleche = !actif ? ArrowUpDown : decroissant ? ArrowDown : ArrowUp;
                  return (
                    <th
                      key={c.id}
                      scope="col"
                      aria-sort={c.tri && actif ? (decroissant ? 'descending' : 'ascending') : undefined}
                      className={`border-b border-trait bg-majorelle-clair font-semibold ${i === 0 ? 'sticky left-0 z-[1]' : ''}`}
                    >
                      {c.tri ? (
                        <button type="button" onClick={() => trierPar(c.id)} className="flex min-h-11 w-full items-center gap-1.5 px-3 whitespace-nowrap">
                          {c.nom} <Fleche aria-hidden className={`size-3.5 ${actif ? '' : 'opacity-40'}`} />
                        </button>
                      ) : (
                        <span className="px-3">{c.nom}</span>
                      )}
                    </th>
                  );
                })}
                <th scope="col" className="border-b border-trait bg-majorelle-clair px-3 font-semibold">Ma liste</th>
              </tr>
            </thead>
            <tbody>
              {liste.map((e) => {
                const suivie = Boolean(suivi.ecoles[e.id]);
                return (
                  <tr key={e.id} className="align-top">
                    {colonnes.map((c, i) =>
                      i === 0 ? (
                        <th key={c.id} scope="row" className="sticky left-0 z-[1] w-32 border-r border-b border-trait bg-white px-3 py-2">
                          <Link to={`/ecoles/${e.id}`} className="inline-flex min-h-11 items-center font-semibold text-majorelle underline underline-offset-4">{c.afficher(e)}</Link>
                        </th>
                      ) : (
                        <td key={c.id} className="max-w-56 border-b border-trait px-3 py-4">{c.afficher(e)}</td>
                      ),
                    )}
                    <td className="border-b border-trait px-3 py-2">
                      <button
                        type="button"
                        aria-pressed={suivie}
                        aria-label={`${e.sigle ?? e.nom} dans ma liste`}
                        // Une note écrite ne s'efface que depuis la fiche, où c'est annoncé.
                        disabled={Boolean(suivi.ecoles[e.id]?.note)}
                        onClick={() => (suivie ? retirerEcole(e.id) : ajouterEcole(e.id))}
                        className="grid size-11 place-items-center"
                      >
                        <Star aria-hidden className={`size-5 ${suivie ? 'fill-safran text-safran' : 'text-doux'}`} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
