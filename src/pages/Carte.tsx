import { Star, WifiOff, X } from 'lucide-react';
import { Component, lazy, Suspense, useCallback, useState, useSyncExternalStore, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Bientot, LigneEcole, Pile, Titre } from '../composants/base.tsx';
import { Filtres } from '../composants/Filtres.tsx';
import { ecoles, types, villes } from '../modele/catalogue.ts';
import { filtrer } from '../modele/filtres.ts';
import type { Ecole } from '../modele/schemas.ts';
import { ajouterEcole, useSuivi } from '../suivi/suivi.ts';

const MoteurCarte = lazy(() => import('../composants/MoteurCarte.tsx'));

const useEnLigne = () =>
  useSyncExternalStore(
    (f) => {
      window.addEventListener('online', f);
      window.addEventListener('offline', f);
      return () => {
        window.removeEventListener('online', f);
        window.removeEventListener('offline', f);
      };
    },
    () => navigator.onLine,
  );

/** Le moteur de carte peut échouer à se charger : la liste des écoles reste alors utilisable. */
class Secours extends Component<{ children: ReactNode; secours: ReactNode }, { panne: boolean }> {
  override state = { panne: false };
  static getDerivedStateFromError = () => ({ panne: true });
  override render() {
    return this.state.panne ? this.props.secours : this.props.children;
  }
}

const SansCarte = () => (
  <p className="flex items-center gap-3 px-5 py-4 text-doux">
    <WifiOff aria-hidden className="size-5 shrink-0" />
    La carte n'est pas disponible pour le moment. Voici la liste des écoles.
  </p>
);

export default function Carte() {
  const [p, changer] = useSearchParams();
  const suivi = useSuivi();
  const enLigne = useEnLigne();
  const [panne, setPanne] = useState(false);
  const liste = filtrer(p, suivi);
  const choisie = liste.find((e) => e.id === p.get('ecole')) ?? null;
  const sansPosition = liste.filter((e) => !e.coordonnees.valeur).length;

  const choisir = useCallback(
    (id: string | null) =>
      changer(
        (avant) => {
          const q = new URLSearchParams(avant);
          if (id && ecoles.has(id)) q.set('ecole', id);
          else q.delete('ecole');
          return q;
        },
        { replace: true },
      ),
    [changer],
  );
  const enPanne = useCallback(() => setPanne(true), []);

  return (
    <>
      <Titre>Carte des écoles</Titre>
      <Filtres resultats={liste.length} />
      {!enLigne || panne ? (
        <SansCarte />
      ) : (
        <Secours secours={<SansCarte />}>
          <div role="region" aria-label="Carte des écoles" className="relative h-[54dvh] min-h-80 bg-trait">
            <Suspense fallback={null}>
              <MoteurCarte ecoles={liste} choisie={choisie?.id ?? null} choisir={choisir} enPanne={enPanne} />
            </Suspense>
            {choisie && <MiniFiche ecole={choisie} fermer={() => choisir(null)} />}
          </div>
          <p className="px-5 pt-2 text-sm text-doux">
            Positions relevées dans OpenStreetMap, à vérifier.
            {sansPosition > 0 && ` Position manquante pour ${sansPosition} école${sansPosition > 1 ? 's' : ''}, sans repère sur la carte.`}
          </p>
        </Secours>
      )}
      <section className="px-5 py-4">
        <h2 className="mb-3 text-xl font-semibold">Écoles affichées</h2>
        {liste.length > 0 ? (
          <Pile>{liste.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile>
        ) : (
          <Bientot>Aucune école ne correspond à ces filtres.</Bientot>
        )}
      </section>
    </>
  );
}

function MiniFiche({ ecole, fermer }: { ecole: Ecole; fermer: () => void }) {
  const suivie = useSuivi().ecoles[ecole.id];
  return (
    <article className="absolute inset-x-3 bottom-8 rounded-2xl bg-white p-4 shadow-lg">
      <button type="button" aria-label="Fermer" onClick={fermer} className="absolute top-1 right-1 grid size-11 place-items-center text-doux">
        <X aria-hidden className="size-5" />
      </button>
      <h2 className="pr-9 text-lg leading-tight font-semibold">{ecole.sigle ?? ecole.nom}</h2>
      <p className="mt-1 text-sm text-doux">
        {types.get(ecole.type)?.nom_complet}, {villes.get(ecole.ville)?.nom}, {ecole.secteur}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Link to={`/ecoles/${ecole.id}`} className="inline-flex min-h-11 items-center rounded-full bg-majorelle px-4 font-semibold text-white">Voir la fiche</Link>
        <button
          type="button"
          disabled={Boolean(suivie)}
          onClick={() => ajouterEcole(ecole.id)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-majorelle-clair px-4 font-semibold text-majorelle"
        >
          <Star aria-hidden className={`size-4 ${suivie ? 'fill-safran text-safran' : ''}`} />
          {suivie ? 'Dans ma liste' : 'Ajouter à ma liste'}
        </button>
      </div>
    </article>
  );
}
