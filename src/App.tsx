import { CalendarDays, Compass, House, Map, Star } from 'lucide-react';
import { lazy, Suspense, useEffect } from 'react';
import { Link, Route, Routes, useLocation, useNavigationType } from 'react-router';
import { Definition } from './composants/Mots.tsx';
import { t } from './langue/langue.ts';
import { Accueil } from './pages/Accueil.tsx';
import { Agenda } from './pages/Agenda.tsx';
import { ApresBac } from './pages/ApresBac.tsx';
import { Calculateur } from './pages/Calculateur.tsx';
import { Comparateur } from './pages/Comparateur.tsx';
import { Checklist } from './pages/Checklist.tsx';
import { FicheConcours } from './pages/FicheConcours.tsx';
import { FicheDomaine } from './pages/FicheDomaine.tsx';
import { FicheEcole } from './pages/FicheEcole.tsx';
import { FicheReseau } from './pages/FicheReseau.tsx';
import { FicheMetier } from './pages/FicheMetier.tsx';
import { Explorer } from './pages/Explorer.tsx';
import { Glossaire } from './pages/Glossaire.tsx';
import { Introuvable } from './pages/Introuvable.tsx';
import { ListeEcoles, ListeMetiers } from './pages/Listes.tsx';
import { MaListe } from './pages/MaListe.tsx';
import { Questionnaire } from './pages/Questionnaire.tsx';
import { Reglages } from './pages/Reglages.tsx';
import { useErreurSauvegarde } from './suivi/suivi.ts';

const Carte = lazy(() => import('./pages/Carte.tsx'));

const onglets = [
  { vers: '/', nom: t('Accueil'), Icone: House },
  { vers: '/explorer', nom: t('Explorer'), Icone: Compass },
  { vers: '/carte', nom: t('Carte'), Icone: Map },
  { vers: '/ma-liste', nom: t('Ma liste'), Icone: Star },
  { vers: '/agenda', nom: t('Agenda'), Icone: CalendarDays },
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
  const { pathname } = useLocation();
  // La checklist est la seconde page de l'onglet Agenda.
  const ongletActif = pathname === '/checklist' ? '/agenda' : pathname;
  return (
    <div className="mx-auto min-h-dvh max-w-2xl pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
      <RemonterEnHaut />
      {erreur && (
        <p role="alert" className="bg-safran-clair px-5 py-3 text-sm text-safran-fonce">
          {t("Ce navigateur refuse d'enregistrer ta liste. Quitte la navigation privée ou installe l'application.")}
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
          <Route path="/reseaux/:id" element={<FicheReseau />} />
          <Route path="/concours/:id" element={<FicheConcours />} />
          <Route path="/carte" element={<Suspense fallback={<p className="p-5 text-doux">{t('Chargement')}</p>}><Carte /></Suspense>} />
          <Route path="/calculateur" element={<Calculateur />} />
          <Route path="/comparateur" element={<Comparateur />} />
          <Route path="/ma-liste" element={<MaListe />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/questionnaire/:etape?" element={<Questionnaire />} />
          <Route path="/apres-le-bac" element={<ApresBac />} />
          <Route path="/glossaire" element={<Glossaire />} />
          <Route path="/checklist" element={<Checklist />} />
          <Route path="/reglages" element={<Reglages />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>
      <Definition />
      <nav
        aria-label={t('Navigation principale')}
        className="fixed inset-x-0 bottom-0 z-10 border-t border-trait bg-white pb-[env(safe-area-inset-bottom)]"
      >
        <ul className="mx-auto flex max-w-2xl">
          {onglets.map(({ vers, nom, Icone }) => (
            <li key={vers} className="flex-1">
              <Link
                to={vers}
                aria-current={ongletActif === vers ? 'page' : undefined}
                className="group flex flex-col items-center gap-1 pt-2 pb-2.5 text-xs font-medium text-doux aria-[current=page]:text-majorelle"
              >
                <span className="rounded-full px-4 py-1 group-aria-[current=page]:bg-majorelle-clair">
                  <Icone aria-hidden className="size-5" />
                </span>
                {nom}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
