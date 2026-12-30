import { ArrowLeft, ChevronDown, ChevronRight, ExternalLink } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { annees as enAnnees, compter, enDate, enArabe, t, virgule } from '../langue/langue.ts';
import { domaines, nomCourt, parVoie, types, villes, voies } from '../modele/catalogue.ts';
import type { Domaine, Ecole, Filiere as FiliereEcole, Info, LISTES, Localise, Metier, Reseau, Source } from '../modele/schemas.ts';
import { natureDe } from '../modele/sources.ts';
import { useSuivi } from '../suivi/suivi.ts';
import { IconeDomaine } from './icones.tsx';
import { Mots } from './Mots.tsx';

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

/** Section qui s'ouvre au toucher. Le titre reste lisible par la recherche du navigateur et les lecteurs d'écran. */
export function Depliable({ titre, ouvert, children }: { titre: string; ouvert?: boolean; children: ReactNode }) {
  return (
    <details open={ouvert} className="group border-b border-trait">
      <summary className="flex min-h-15 list-none items-center justify-between gap-3 px-5 py-3 [&::-webkit-details-marker]:hidden">
        <h2 className="text-xl font-semibold">{titre}</h2>
        <ChevronDown aria-hidden className="size-6 shrink-0 text-majorelle transition-transform group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className="grid gap-4 px-5 pt-1 pb-6">{children}</div>
    </details>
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
      <ArrowLeft aria-hidden className="size-5 rtl:-scale-x-100" /> {t('Retour')}
    </button>
  );
}

/** Barre du haut des pages sans image. */
export const Haut = () => <div className="bg-majorelle px-5 py-1 text-white"><Retour /></div>;

type FicheImagee = { image: { fichier: string; alt: string; auteur: string; licence: string; url_source: string } | null } & Localise;

export function Bandeau({ fiche, domaine, surtitre, titre, sous, voies: siennes, action }: {
  fiche: FicheImagee; domaine?: Domaine; surtitre?: string; titre: string; sous?: string; voies?: Ecole['voie'][]; action?: ReactNode;
}) {
  const couleur = domaine?.couleur ?? '#3338a8';
  return (
    <header>
      <div className="relative overflow-hidden px-5 pt-3 pb-7 text-white sm:rounded-b-3xl" style={{ backgroundColor: couleur }}>
        <Etoile className="absolute -top-8 -end-10 size-52 opacity-10" />
        <div className="relative">
          <Retour />
          {!fiche.image && domaine && <IconeDomaine nom={domaine.icone} className="mt-5 size-10" />}
          {surtitre && <p className="mt-4 font-medium">{surtitre}</p>}
          <h1 className="mt-1 text-3xl leading-tight font-bold tracking-tight">{titre}</h1>
          {sous && <p className="mt-2">{sous}</p>}
          {siennes && (
            <p className="mt-3 flex flex-wrap gap-2">
              {siennes.map((v) => (
                <Link key={v} to={`/ecoles?voie=${v}`} className="inline-flex min-h-9 items-center rounded-full border border-white/60 px-3 text-sm font-medium">
                  {voies.get(v)?.nom}
                </Link>
              ))}
            </p>
          )}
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
            {t('Photo : ')}<a className="underline" href={fiche.image.url_source}>{fiche.image.auteur}</a>{virgule}{fiche.image.licence}
          </figcaption>
        </figure>
      )}
      {enArabe && fiche.traduction !== 'complete' && (
        <p className="mx-5 mt-4 rounded-xl bg-majorelle-clair px-4 py-3 text-sm">
          {fiche.traduction === 'partielle'
            ? t("Une partie de cette fiche n'est pas encore traduite.")
            : t("Cette fiche n'est pas encore traduite. Elle s'affiche en français.")}
        </p>
      )}
    </header>
  );
}

export const AVerifier = () => (
  <>
    {/* Marque de sens : seule sur sa ligne, l'étiquette partirait à gauche en arabe. */}
    {enArabe && '\u200f'}
    <span className="inline-block whitespace-nowrap rounded-md bg-safran-clair px-2 py-0.5 text-sm font-medium text-safran-fonce">{t('À vérifier')}</span>
  </>
);

export const SourceSecondaire = () => (
  <p className="mt-1.5 text-sm font-medium text-safran-fonce">{t('Source secondaire, à vérifier')}</p>
);

const natures = {
  officielle: 'Source officielle marocaine',
  secondaire: 'Source secondaire',
  'université privée': 'Source secondaire (université privée)',
  position: 'Source non officielle, pour la position seulement',
} as const;

export const DatesIndicatives = ({ annee }: { annee: string }) => (
  <p className="my-2 inline-block rounded-md bg-safran-clair px-2 py-0.5 text-sm font-medium text-safran-fonce">
    {t('Dates {annee}, à titre indicatif', { annee })}
  </p>
);

export function Donnee<T>({ nom, info, afficher }: { nom: string; info: Info<T>; afficher?: (v: T) => ReactNode }) {
  return (
    <div className="border-b border-trait py-3 last:border-0">
      <dt className="text-sm text-doux"><Mots>{nom}</Mots></dt>
      <dd className="mt-0.5">
        {info.valeur === null ? (
          <AVerifier />
        ) : (
          <span className="font-medium">{afficher ? afficher(info.valeur) : <Mots>{String(info.valeur)}</Mots>}</span>
        )}
        {info.valeur !== null && info.annee && <span className="text-sm text-doux">{t(' (pour {annee})', { annee: info.annee })}</span>}
        {info.secondaire && <SourceSecondaire />}
        {info.note && <p className="mt-1 text-sm text-doux"><Mots>{info.note}</Mots></p>}
      </dd>
    </div>
  );
}

/** Un texte ou une liste sourcés, hors tableau de données. */
export function Texte<T>({ info, afficher }: { info: Info<T>; afficher?: (v: T) => ReactNode }) {
  return (
    <>
      {info.valeur === null ? <AVerifier /> : afficher ? afficher(info.valeur) : <p><Mots>{String(info.valeur)}</Mots></p>}
      {info.valeur !== null && info.annee && <p className="mt-2 text-sm text-doux">{t('Information pour {annee}.', { annee: info.annee })}</p>}
      {info.secondaire && <SourceSecondaire />}
      {info.note && <p className="mt-2 text-sm text-doux"><Mots>{info.note}</Mots></p>}
    </>
  );
}

export const Donnees = ({ children }: { children: ReactNode }) => (
  <dl className="rounded-2xl bg-white px-4 py-1">{children}</dl>
);

const LienSource = ({ source: s }: { source: Source }) => (
  <li className="py-3">
    <a href={s.url} target="_blank" rel="noreferrer" className="flex items-start gap-2 font-medium text-majorelle">
      <span className="min-w-0 flex-1">{s.titre}</span>
      <ExternalLink aria-label={t('(nouvel onglet)')} className="mt-1 size-4 shrink-0" />
    </a>
    <p className="mt-0.5 text-sm text-doux">
      {t(natures[natureDe(s.url) ?? 'officielle'])}
      {virgule}
      {s.consulte_le ? t('consultée le {date}', { date: enDate(s.consulte_le) }) : t('page pas encore consultée')}
    </p>
  </li>
);

/** Les sources officielles d'abord, les autres à part. */
export function Sources({ fiche }: { fiche: { sources: Source[]; statut_verification: string; verifie_le: string | null } }) {
  const officielles = fiche.sources.filter((s) => s.officielle);
  const autres = fiche.sources.filter((s) => !s.officielle);
  return (
    <Section titre={t('Sources')}>
      <p className="mb-3 text-sm text-doux">
        {fiche.verifie_le ? t('Fiche vérifiée le {date}.', { date: enDate(fiche.verifie_le) }) : t('Cette fiche attend encore une vérification.')}
      </p>
      {officielles.length > 0 && (
        <ul className="divide-y divide-trait rounded-2xl bg-white px-4">{officielles.map((s) => <LienSource key={s.id} source={s} />)}</ul>
      )}
      {autres.length > 0 && (
        <>
          <h3 className="mt-5 mb-2 font-semibold">{t('Sources non officielles, en complément')}</h3>
          <ul className="divide-y divide-trait rounded-2xl bg-white px-4">{autres.map((s) => <LienSource key={s.id} source={s} />)}</ul>
        </>
      )}
    </Section>
  );
}

export function LigneFiche({ vers, titre, sous, domaine, apres }: {
  vers: string; titre: string; sous: ReactNode; domaine?: Domaine; apres?: ReactNode;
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
      <ChevronRight aria-hidden className="size-5 shrink-0 text-doux rtl:-scale-x-100" />
    </Link>
  );
}

export const LigneReseau = ({ reseau }: { reseau: Reseau }) => (
  <LigneFiche
    vers={`/reseaux/${reseau.id}`}
    titre={reseau.nom}
    sous={t('Ce que ces écoles ont en commun')}
    domaine={domaines.get(reseau.domaines[0]!)}
  />
);

/** Mention des écoles privées reconnues, dans les listes, sur la carte et dans le comparateur. */
export const ReconnuEtat = ({ ecole }: { ecole: Ecole }) =>
  ecole.reconnu_etat?.valeur === 'oui' && <span className="block text-sm font-medium text-majorelle">{t("Reconnu par l'État")}</span>;

export function LigneEcole({ ecole }: { ecole: Ecole }) {
  const suivie = useSuivi().ecoles[ecole.id];
  return (
    <LigneFiche
      vers={`/ecoles/${ecole.id}`}
      titre={nomCourt(ecole)}
      sous={<>{types.get(ecole.type)?.nom_complet}{virgule}{villes.get(ecole.ville)?.nom}<ReconnuEtat ecole={ecole} /></>}
      domaine={domaines.get(ecole.domaines[0]!)}
      apres={suivie && <Etoile className="size-4 shrink-0 text-safran" />}
    />
  );
}

/** Écoles regroupées par voie, puis par ordre alphabétique. */
export const EcolesParVoie = ({ ecoles }: { ecoles: Ecole[] }) => (
  <div className="grid gap-6">
    {parVoie(ecoles).map((g) => (
      <section key={g.voie.id}>
        <h3 className="mb-2 font-semibold">{g.voie.nom}</h3>
        <Pile>{g.ecoles.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile>
      </section>
    ))}
  </div>
);

export const LigneMetier = ({ metier }: { metier: Metier }) => (
  <LigneFiche vers={`/metiers/${metier.id}`} titre={metier.nom} sous={metier.resume} domaine={domaines.get(metier.domaines[0]!)} />
);

export const OngletsAgenda = () => (
  <nav aria-label={t('Agenda')} className="mx-5 mb-2 grid grid-cols-2 gap-1 rounded-full bg-majorelle-clair p-1">
    {[['/agenda', t('Concours')], ['/checklist', t('Checklist')]].map(([vers, nom]) => (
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

export const TITRES = {
  troncs_communs: 'Troncs communs, après le bac',
  dut: 'DUT, après le bac',
  filieres: 'Filières',
  licences: 'Licences',
  bachelors: 'Bachelors, en un an après un bac+2',
  cycles_ingenieur: "Cycles d'ingénieur",
} as const satisfies Record<(typeof LISTES)[number], string>;

export const Filiere = ({ filiere: f }: { filiere: FiliereEcole }) => (
  <li className="flex items-baseline justify-between gap-3 py-2">
    <span className="min-w-0">
      {f.nom}
      {f.note && <span className="block text-sm text-doux">{f.note}</span>}
      {f.secondaire && <SourceSecondaire />}
    </span>
    {f.places && <span className="shrink-0 whitespace-nowrap text-sm text-doux">{compter(f.places, 'place')}</span>}
  </li>
);

export const Pile = ({ children }: { children: ReactNode }) => <div className="grid gap-2">{children}</div>;

export const Bientot = ({ children }: { children: ReactNode }) => (
  <p className="rounded-2xl border border-dashed border-doux/40 px-4 py-3 text-doux">{children}</p>
);

/** « En gros, c'est quoi ? », ou la phrase courte de la fiche tant que le résumé n'est pas écrit. */
export const EnGros = ({ texte, sinon }: { texte?: string; sinon?: string }) =>
  texte ? (
    <section className="mx-5 mt-5 rounded-2xl bg-white p-4">
      <h2 className="text-xl font-semibold">{t("En gros, c'est quoi ?")}</h2>
      <p className="mt-2 text-lg"><Mots>{texte}</Mots></p>
    </section>
  ) : (
    sinon && <p className="px-5 pt-6 pb-2 text-lg"><Mots>{sinon}</Mots></p>
  );

/** Rappelle que la rubrique est un exemple rédigé, sans source officielle. */
export const Exemple = () => (
  <p className="mb-3 inline-block rounded-md bg-majorelle-clair px-2 py-0.5 text-sm font-medium text-majorelle">{t('Exemple, à titre indicatif')}</p>
);

export const apresLeBac = ({ min, max }: { min: number; max: number }) => t('{duree} après le bac', { duree: enAnnees(min, max) });
