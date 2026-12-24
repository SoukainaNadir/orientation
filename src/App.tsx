import { Compass, House, ListChecks, Map, Star } from 'lucide-react';
import { lazy, Suspense, useEffect } from 'react';
import { NavLink, Route, Routes, useLocation, useNavigationType } from 'react-router';
import { Accueil } from './pages/Accueil.tsx';
import { Comparateur } from './pages/Comparateur.tsx';
import { Checklist } from './pages/Checklist.tsx';
import { FicheConcours } from './pages/FicheConcours.tsx';
import { FicheDomaine } from './pages/FicheDomaine.tsx';
import { FicheEcole } from './pages/FicheEcole.tsx';
import { FicheMetier } from './pages/FicheMetier.tsx';
import { Explorer } from './pages/Explorer.tsx';
import { Introuvable } from './pages/Introuvable.tsx';
import { ListeEcoles, ListeMetiers } from './pages/Listes.tsx';
import { MaListe } from './pages/MaListe.tsx';
import { Reglages } from './pages/Reglages.tsx';
import { useErreurSauvegarde } from './suivi/suivi.ts';

const Carte = lazy(() => import('./pages/Carte.tsx'));

const onglets = [
  { vers: '/', nom: 'Accueil', Icone: House },
  { vers: '/explorer', nom: 'Explorer', Icone: Compass },
  { vers: '/carte', nom: 'Carte', Icone: Map },
  { vers: '/ma-liste', nom: 'Ma liste', Icone: Star },
  { vers: '/checklist', nom: 'Checklist', Icone: ListChecks },
];

function RemonterEnHaut() {
  const { pathname } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (type !== 'POP') window.scrollTo(0, 0);
  }, [pathname, type]);
  return null;
}

export function App() {
  const erreur = useErreurSauvegarde();
  return (
    <div className="mx-auto min-h-dvh max-w-2xl pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
      <RemonterEnHaut />
      {erreur && (
        <p role="alert" className="bg-safran-clair px-5 py-3 text-sm text-safran-fonce">
          Ce navigateur refuse d'enregistrer ta liste. Quitte la navigation privée ou installe l'application.
        </p>
      )}
      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/explorer" element={<Explorer />} />
          <Route path="/domaines/:id" element={<FicheDomaine />} />
          <Route path="/metiers" element={<ListeMetiers />} />
          <Route path="/metiers/:id" element={<FicheMetier />} />
          <Route path="/ecoles" element={<ListeEcoles />} />
          <Route path="/ecoles/:id" element={<FicheEcole />} />
          <Route path="/concours/:id" element={<FicheConcours />} />
          <Route path="/carte" element={<Suspense fallback={<p className="p-5 text-doux">Chargement</p>}><Carte /></Suspense>} />
          <Route path="/comparateur" element={<Comparateur />} />
          <Route path="/ma-liste" element={<MaListe />} />
          <Route path="/checklist" element={<Checklist />} />
          <Route path="/reglages" element={<Reglages />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>
      <nav
        aria-label="Navigation principale"
        className="fixed inset-x-0 bottom-0 z-10 border-t border-trait bg-white pb-[env(safe-area-inset-bottom)]"
      >
        <ul className="mx-auto flex max-w-2xl">
          {onglets.map(({ vers, nom, Icone }) => (
            <li key={vers} className="flex-1">
              <NavLink
                to={vers}
                end={vers === '/'}
                className="group flex flex-col items-center gap-1 pt-2 pb-2.5 text-xs font-medium text-doux aria-[current=page]:text-majorelle"
              >
                <span className="rounded-full px-4 py-1 group-aria-[current=page]:bg-majorelle-clair">
                  <Icone aria-hidden className="size-5" />
                </span>
                {nom}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
