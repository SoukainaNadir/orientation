import { ArrowLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { domaines, types, villes } from '../modele/catalogue.ts';
import type { Domaine, Ecole, Info, Metier, Source } from '../modele/schemas.ts';
import { useSuivi } from '../suivi/suivi.ts';
import { IconeDomaine } from './icones.tsx';

export function Titre({ children, sous }: { children: ReactNode; sous?: ReactNode }) {
  return (
    <header className="px-5 pt-8 pb-5">
      <h1 className="text-3xl font-bold tracking-tight">{children}</h1>
      {sous && <p className="mt-2 text-doux">{sous}</p>}
    </header>
  );
}

export function Section({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section className="px-5 py-4">
      <h2 className="mb-3 text-xl font-semibold">{titre}</h2>
      {children}
    </section>
  );
}

/** Étoile à huit branches, reprise des zelliges. */
export function Etoile({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className} fill="currentColor">
      <rect x="15" y="15" width="70" height="70" />
      <rect x="15" y="15" width="70" height="70" transform="rotate(45 50 50)" />
    </svg>
  );
}

export function Retour() {
  const naviguer = useNavigate();
  return (
    <button
      type="button"
      // Fiche ouverte par un lien direct : pas d'historique, on revient à Explorer.
      onClick={() => ((window.history.state?.idx ?? 0) > 0 ? naviguer(-1) : naviguer('/explorer'))}
      className="flex min-h-11 items-center gap-1.5 font-medium"
    >
      <ArrowLeft aria-hidden className="size-5" /> Retour
    </button>
  );
}

type FicheImagee = { image: { fichier: string; alt: string; auteur: string; licence: string; url_source: string } | null };

export function Bandeau({ fiche, domaine, surtitre, titre, action }: {
  fiche: FicheImagee; domaine?: Domaine; surtitre?: string; titre: string; action?: ReactNode;
}) {
  const couleur = domaine?.couleur ?? '#3338a8';
  return (
    <header>
      <div className="relative overflow-hidden px-5 pt-3 pb-7 text-white sm:rounded-b-3xl" style={{ backgroundColor: couleur }}>
        <Etoile className="absolute -top-8 -right-10 size-52 opacity-10" />
        <div className="relative">
          <Retour />
          {!fiche.image && domaine && <IconeDomaine nom={domaine.icone} className="mt-5 size-10" />}
          {surtitre && <p className="mt-4 font-medium">{surtitre}</p>}
          <h1 className="mt-1 text-3xl leading-tight font-bold tracking-tight">{titre}</h1>
          {action && <div className="mt-5">{action}</div>}
        </div>
      </div>
      {fiche.image && (
        <figure className="px-5 pt-5">
          <img
            src={`./images/${fiche.image.fichier}`}
            alt={fiche.image.alt}
            className="aspect-video w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-xs text-doux">
            Photo : <a className="underline" href={fiche.image.url_source}>{fiche.image.auteur}</a>, {fiche.image.licence}
          </figcaption>
        </figure>
      )}
    </header>
  );
}

export const AVerifier = () => (
  <span className="inline-block whitespace-nowrap rounded-md bg-safran-clair px-2 py-0.5 text-sm font-medium text-safran-fonce">À vérifier</span>
);

export const DatesIndicatives = ({ annee }: { annee: string }) => (
  <p className="my-2 inline-block rounded-md bg-safran-clair px-2 py-0.5 text-sm font-medium text-safran-fonce">
    Dates {annee}, à titre indicatif
  </p>
);

export function Donnee<T>({ nom, info, afficher }: { nom: string; info: Info<T>; afficher?: (v: T) => ReactNode }) {
  return (
    <div className="border-b border-trait py-3 last:border-0">
      <dt className="text-sm text-doux">{nom}</dt>
      <dd className="mt-0.5">
        {info.valeur === null ? (
          <AVerifier />
        ) : (
          <span className="font-medium">{afficher ? afficher(info.valeur) : String(info.valeur)}</span>
        )}
        {info.valeur !== null && info.annee && <span className="text-sm text-doux"> (pour {info.annee})</span>}
        {info.note && <p className="mt-1 text-sm text-doux">{info.note}</p>}
      </dd>
    </div>
  );
}

/** Un texte ou une liste sourcés, hors tableau de données. */
export function Texte<T>({ info, afficher }: { info: Info<T>; afficher?: (v: T) => ReactNode }) {
  return (
    <>
      {info.valeur === null ? <AVerifier /> : afficher ? afficher(info.valeur) : <p>{String(info.valeur)}</p>}
      {info.valeur !== null && info.annee && <p className="mt-2 text-sm text-doux">Information pour {info.annee}.</p>}
      {info.note && <p className="mt-2 text-sm text-doux">{info.note}</p>}
    </>
  );
}

export const Donnees = ({ children }: { children: ReactNode }) => (
  <dl className="rounded-2xl bg-white px-4 py-1">{children}</dl>
);

export const enDate = (jour: string) =>
  new Date(`${jour}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

export function Sources({ fiche }: { fiche: { sources: Source[]; statut_verification: string; verifie_le: string | null } }) {
  return (
    <Section titre="Sources">
      <p className="mb-3 text-sm text-doux">
        {fiche.verifie_le ? `Fiche vérifiée le ${enDate(fiche.verifie_le)}.` : 'Cette fiche attend encore une vérification.'}
      </p>
      <ul className="divide-y divide-trait rounded-2xl bg-white px-4">
        {fiche.sources.map((s) => (
          <li key={s.id} className="py-3">
            <a href={s.url} target="_blank" rel="noreferrer" className="flex items-start gap-2 font-medium text-majorelle">
              <span className="min-w-0 flex-1">{s.titre}</span>
              <ExternalLink aria-label="(nouvel onglet)" className="mt-1 size-4 shrink-0" />
            </a>
            <p className="mt-0.5 text-sm text-doux">
              {s.officielle ? 'Source officielle marocaine' : 'Source non officielle, pour la position seulement'}
              {s.consulte_le ? `, consultée le ${enDate(s.consulte_le)}` : ', page pas encore consultée'}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function LigneFiche({ vers, titre, sous, domaine, apres }: {
  vers: string; titre: string; sous: string; domaine?: Domaine; apres?: ReactNode;
}) {
  return (
    <Link to={vers} className="flex items-center gap-3 rounded-2xl bg-white p-3 active:bg-majorelle-clair">
      <span
        className="grid size-12 shrink-0 place-items-center rounded-xl text-white"
        style={{ backgroundColor: domaine?.couleur ?? '#3338a8' }}
      >
        <IconeDomaine nom={domaine?.icone ?? ''} className="size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{titre}</span>
        <span className="block text-sm text-doux">{sous}</span>
      </span>
      {apres}
      <ChevronRight aria-hidden className="size-5 shrink-0 text-doux" />
    </Link>
  );
}

export function LigneEcole({ ecole }: { ecole: Ecole }) {
  const suivie = useSuivi().ecoles[ecole.id];
  return (
    <LigneFiche
      vers={`/ecoles/${ecole.id}`}
      titre={ecole.sigle ?? ecole.nom}
      sous={`${types.get(ecole.type)?.nom_complet}, ${villes.get(ecole.ville)?.nom}`}
      domaine={domaines.get(ecole.domaines[0]!)}
      apres={suivie && <Etoile className="size-4 shrink-0 text-safran" />}
    />
  );
}

export const LigneMetier = ({ metier }: { metier: Metier }) => (
  <LigneFiche vers={`/metiers/${metier.id}`} titre={metier.nom} sous={metier.resume} domaine={domaines.get(metier.domaines[0]!)} />
);

export const OngletsAgenda = () => (
  <nav aria-label="Agenda" className="mx-5 mb-2 grid grid-cols-2 gap-1 rounded-full bg-majorelle-clair p-1">
    {[['/agenda', 'Concours'], ['/checklist', 'Checklist']].map(([vers, nom]) => (
      <NavLink
        key={vers}
        to={vers!}
        replace
        className="grid min-h-11 place-items-center rounded-full font-medium aria-[current=page]:bg-white aria-[current=page]:text-majorelle"
      >
        {nom}
      </NavLink>
    ))}
  </nav>
);

export const Pile = ({ children }: { children: ReactNode }) => <div className="grid gap-2">{children}</div>;

export const Bientot = ({ children }: { children: ReactNode }) => (
  <p className="rounded-2xl border border-dashed border-doux/40 px-4 py-3 text-doux">{children}</p>
);
