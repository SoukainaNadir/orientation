import { Calculator, ExternalLink } from 'lucide-react';
import { Link } from 'react-router';
import { enNote, enumerer, t } from '../langue/langue.ts';
import { catalogue, licenceEducation, sansSeuil, seuilsDe, seuilsDeLaSerie } from '../modele/catalogue.ts';
import type { Info, SeuilsConcours, Serie, Source } from '../modele/schemas.ts';
import { Bientot, SourceSecondaire } from './base.tsx';

type Seuil = Info<{ min: number; max: number }>;

export const enSeuil = ({ min, max }: { min: number; max: number }) => (min === max ? enNote(min) : t('{min} à {max}', { min: enNote(min), max: enNote(max) }));

const attendue = catalogue.seuils.annee_attendue;
const annees = [4, 3, 2, 1].map((n) => String(attendue - n));

/** Une colonne par année, puis l'année attendue. */
export function TableauSeuils({ concours, serie = 'pc' }: { concours: SeuilsConcours; serie?: Serie }) {
  const parAnnee = new Map(seuilsDeLaSerie(concours, serie).map((s) => [s.annee, s.valeur]));
  return (
    <table className="w-full table-fixed text-center text-sm">
      <caption className="sr-only">{t('Seuils des années passées')}</caption>
      <thead>
        <tr>{[...annees, String(attendue)].map((a) => <th key={a} scope="col" className="pb-1 font-normal text-doux">{a}</th>)}</tr>
      </thead>
      <tbody>
        <tr className="align-top">
          {annees.map((a) => {
            const v = parAnnee.get(a);
            return <td key={a} className="px-0.5 font-semibold">{v ? enSeuil(v) : <><span aria-hidden>–</span><span className="sr-only">{t('Pas de valeur trouvée')}</span></>}</td>;
          })}
          <td className="px-0.5 text-doux">{t('En attente')}</td>
        </tr>
      </tbody>
    </table>
  );
}

/** Dit d'où viennent les chiffres : une école peut publier une année et pas les autres. */
export function OrigineSeuils({ seuils }: { seuils: Seuil[] }) {
  const officielles = seuils.filter((s) => !s.secondaire).map((s) => s.annee!);
  if (officielles.length === seuils.length) return null;
  if (officielles.length === 0) return <SourceSecondaire />;
  return (
    <p className="mt-1.5 text-sm font-medium text-safran-fonce">
      {t('Source officielle pour {annees}. Source secondaire, à vérifier, pour le reste.', { annees: enumerer(officielles) })}
    </p>
  );
}

const guideCpge = catalogue.concours.find((c) => c.id === 'candidature-cpge')?.sources.find((s) => s.id === 'cpge-guide-2026');

export const Liens = ({ sources }: { sources: Source[] }) => (
  <ul className="mt-2 text-sm">
    {sources.map((s) => (
      <li key={s.id}>
        <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1.5 text-majorelle underline underline-offset-4">
          {s.titre} <ExternalLink aria-label={t('(nouvel onglet)')} className="size-3.5 shrink-0" />
        </a>
      </li>
    ))}
  </ul>
);

export const SansSeuilCpge = () => (
  <div className="rounded-2xl bg-white p-4">
    <h3 className="font-semibold">{t('Pas de seuil pour les classes préparatoires')}</h3>
    <p className="mt-1">
      {t('La sélection suit une autre formule : la moyenne de la première année du bac, la moyenne du bac, les notes des matières de la filière, une note du conseil de classe sur 25 et une note qui tient compte du redoublement. La candidature se fait en mai ou en juin, avant les résultats du bac.')}
    </p>
    {guideCpge && <Liens sources={[guideCpge]} />}
  </div>
);

const VersCalculateur = () => (
  <Link to="/calculateur" className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-majorelle px-5 font-semibold text-majorelle">
    <Calculator aria-hidden className="size-4" /> {t('Calculer ma note de présélection')}
  </Link>
);

/** Historique des seuils d'une école ou d'un réseau. Rien si l'école n'est pas suivie. */
export function Seuils({ fiche }: { fiche: { id: string; type: string; reseau?: string } }) {
  if (fiche.type === 'cpge') return <SansSeuilCpge />;
  if (sansSeuil(fiche)) return <Bientot>{t('Pas de seuil publié : la présélection se fait selon les places et le classement des candidats.')}</Bientot>;
  if (licenceEducation(fiche))
    return (
      <div className="rounded-2xl bg-white p-4">
        <p>{t("Licence d'éducation : pas de seuil publié. La note de présélection est multipliée par un coefficient, selon le bac et la filière.")}</p>
        <VersCalculateur />
      </div>
    );
  const concours = seuilsDe(fiche);
  if (!concours) return null;
  const seuils = seuilsDeLaSerie(concours, 'pc');
  const citees = new Set(seuils.flatMap((s) => s.sources));
  return (
    <div className="rounded-2xl bg-white p-4">
      <h3 className="font-semibold">{t('Seuils des années passées')}</h3>
      <p className="mb-3 text-sm text-doux">{'toutes' in concours.series ? t('Tous les bacs') : t('Bac Sciences physiques')}</p>
      <TableauSeuils concours={concours} />
      <p className="mt-3">{t('Le seuil ouvre seulement la porte du concours écrit. Il change chaque année.')}</p>
      <p className="mt-1 text-sm text-doux">{t('Seuil {annee} : publié en général vers la mi-juillet, après le bac.', { annee: attendue })}</p>
      {concours.remarque && <p className="mt-1 text-sm text-doux">{concours.remarque}</p>}
      <OrigineSeuils seuils={seuils} />
      <VersCalculateur />
      <Liens sources={catalogue.seuils.sources.filter((s) => citees.has(s.id))} />
    </div>
  );
}
