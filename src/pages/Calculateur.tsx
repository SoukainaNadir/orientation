import { useState } from 'react';
import { Link } from 'react-router';
import { Bientot, Haut, Pile, Section, SourceSecondaire, Titre } from '../composants/base.tsx';
import { enSeuil, Liens, OrigineSeuils, SansSeuilCpge, TableauSeuils } from '../composants/Seuils.tsx';
import { comparer, enNote, t } from '../langue/langue.ts';
import { catalogue, ecoles, nomCourt, reseaux, seuilsDeLaSerie, trouver } from '../modele/catalogue.ts';
import { nationalNecessaire, notePreselection, position, type Notes } from '../modele/preselection.ts';
import { SERIES, type Serie, type SeuilsConcours } from '../modele/schemas.ts';
import { modifierNotes, useSuivi } from '../suivi/suivi.ts';

const NOMS_SERIES = { pc: t('Sciences physiques'), svt: t('SVT'), sm: t('Sciences mathématiques') };
const POSITIONS = {
  dessus: t('Au-dessus des seuils récents'),
  proche: t("Proche des seuils (moins de 0,5 point d'écart)"),
  dessous: t('En dessous des seuils récents'),
};
/** Où se place le curseur avant le premier choix. */
const DEPART = 12;

/** Accepte « 14,5 » et « 14.5 ». */
const lireNote = (texte: string) => {
  const propre = texte.trim().replace(',', '.');
  return /^\d{1,2}(\.\d{0,2})?$/.test(propre) && Number(propre) <= 20 ? Number(propre) : null;
};

const vers = (c: { reseaux?: string[]; ecoles?: string[] }) => (c.reseaux ? `/reseaux/${c.reseaux[0]}` : `/ecoles/${c.ecoles![0]}`);

function CarteConcours({ concours, serie, notes }: { concours: SeuilsConcours; serie: Serie; notes: Notes }) {
  const seuils = seuilsDeLaSerie(concours, serie);
  const dernier = seuils.at(-1);
  if (!dernier?.valeur) return null;
  // Quand les sources donnent deux chiffres, on compare au plus haut.
  const seuil = dernier.valeur.max;
  const note = notePreselection(notes, concours.calcul);
  const necessaire = nationalNecessaire(seuil, notes.regional, concours.calcul);
  return (
    <li className="rounded-2xl bg-white p-4">
      <h3><Link to={vers(concours)} className="font-semibold text-majorelle underline underline-offset-4">{concours.nom}</Link></h3>
      {note !== null && <p className="mt-1 font-semibold">{POSITIONS[position(note, seuil)]}</p>}
      <p className="mt-1 mb-3 text-sm text-doux">
        {t('Dernier seuil connu : {seuil} en {annee}.', { seuil: enSeuil(dernier.valeur), annee: dernier.annee! })}
        {concours.calcul === 'national' && ` ${t("Ici, seul l'examen national compte.")}`}
        {concours.calcul === 'national' && note !== null && ` ${t('Ta note : {note}.', { note: enNote(note) })}`}
      </p>
      <TableauSeuils concours={concours} serie={serie} />
      {necessaire !== null && (
        <p className="mt-3">
          {necessaire > 20
            ? t("Pour atteindre {seuil}, il faudrait plus de 20 à l'examen national : hors de portée avec cette note au régional.", { seuil: enNote(seuil) })
            : t("Pour atteindre {seuil}, il te faut environ {note} à l'examen national.", { seuil: enNote(seuil), note: enNote(necessaire) })}
        </p>
      )}
      <OrigineSeuils seuils={seuils} />
    </li>
  );
}

export function Calculateur() {
  const { notes } = useSuivi();
  const { serie, regional, national } = notes;
  const [texte, setTexte] = useState(regional === null ? '' : enNote(regional));
  const invalide = texte.trim() !== '' && lireNote(texte) === null;
  const note = notePreselection(notes);
  const { concours, sans_seuil, licence_education: licence, sources } = catalogue.seuils;
  const suivis = concours.filter((c) => seuilsDeLaSerie(c, serie).length > 0);
  const compares = suivis.filter((c) => c.calcul !== 'moyenne-bac');
  const autres = suivis.filter((c) => c.calcul === 'moyenne-bac');
  const sans = [
    ...trouver(reseaux, sans_seuil.reseaux).map((r) => ({ nom: nomCourt(r), vers: `/reseaux/${r.id}` })),
    ...trouver(ecoles, sans_seuil.ecoles).map((e) => ({ nom: nomCourt(e), vers: `/ecoles/${e.id}` })),
  ].sort((a, b) => comparer(a.nom, b.nom));

  return (
    <>
      <Haut />
      <Titre sous={t('Tes notes restent sur ce téléphone. Rien n\'est envoyé.')}>{t('Calculer ma note de présélection')}</Titre>

      <Section titre={t('Tes notes')}>
        <div className="grid gap-5 rounded-2xl bg-white p-4">
          <label className="block">
            <span className="font-medium">{t('Série du bac')}</span>
            <select
              value={serie}
              onChange={(e) => modifierNotes({ serie: e.target.value as Serie })}
              className="mt-1 block min-h-12 w-full rounded-xl border border-trait bg-white px-3"
            >
              {SERIES.map((s) => <option key={s} value={s}>{NOMS_SERIES[s]}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="font-medium">{t("Note de l'examen régional, sur 20")}</span>
            <input
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={texte}
              aria-invalid={invalide}
              aria-describedby={invalide ? 'erreur-regional' : undefined}
              onChange={(e) => {
                setTexte(e.target.value);
                modifierNotes({ regional: lireNote(e.target.value) });
              }}
              className="mt-1 block min-h-12 w-full rounded-xl border border-trait px-3"
            />
            {invalide && <span id="erreur-regional" role="alert" className="mt-1 block text-sm text-safran-fonce">{t('Écris une note entre 0 et 20, par exemple 14,50.')}</span>}
          </label>
          <label className="block">
            <span className="flex justify-between gap-3">
              <span className="font-medium">{t("Note estimée à l'examen national")}</span>
              <span className="font-semibold">{national === null ? t('À choisir') : enNote(national)}</span>
            </span>
            <input
              type="range"
              min={0}
              max={20}
              step={0.25}
              value={national ?? DEPART}
              aria-valuetext={national === null ? t('À choisir') : enNote(national)}
              onChange={(e) => modifierNotes({ national: Number(e.target.value) })}
              // Un appui sans déplacement ne déclenche pas onChange.
              onPointerUp={(e) => modifierNotes({ national: Number(e.currentTarget.value) })}
              className="mt-2 block h-11 w-full accent-majorelle"
            />
          </label>
        </div>
        <div role="status" className="mt-3 rounded-2xl bg-majorelle-clair p-4">
          {note === null ? (
            <p>{t('Ta note de présélection apparaîtra ici avec les deux notes.')}</p>
          ) : (
            <p className="text-lg">{t('Ta note estimée :')} <strong className="font-titre text-2xl">{enNote(note)}</strong></p>
          )}
          <p className="mt-1 text-sm text-doux">{t("Calcul : 75 % de l'examen national et 25 % de l'examen régional.")}</p>
        </div>
      </Section>

      <Section titre={t('À garder en tête')}>
        <ul className="list-disc space-y-1 ps-5">
          <li>{t('Ce sont les seuils des années passées. Presque tous viennent de sources secondaires, à vérifier.')}</li>
          <li>{t('Les seuils de {annee} seront connus en juillet, après le bac.', { annee: catalogue.seuils.annee_attendue })}</li>
          <li>{t("Passer le seuil donne seulement le droit de passer l'écrit.")}</li>
        </ul>
      </Section>

      <Section titre={t('Concours avec un seuil')}>
        <p className="mb-3 text-sm text-doux">{t('Par ordre alphabétique. La comparaison se fait avec le dernier seuil connu.')}</p>
        <ul className="grid gap-2">
          {compares.map((c) => <CarteConcours key={c.id} concours={c} serie={serie} notes={notes} />)}
        </ul>
      </Section>

      <Section titre={t('Seuil sur la moyenne générale du bac')}>
        <p className="mb-3 text-sm text-doux">{t('Ces écoles regardent la moyenne générale du bac. Ta note estimée ne se compare donc pas à leur seuil.')}</p>
        <ul className="grid gap-2">
          {autres.map((c) => <CarteConcours key={c.id} concours={c} serie={serie} notes={notes} />)}
        </ul>
      </Section>

      <Section titre={t("Licence d'éducation (ENS, ESEF, FSE, ENSET)")}>
        <p className="mb-3">{t("La note est multipliée par un coefficient, selon ton bac et la filière. Elle peut donc dépasser 20. Aucun seuil n'est publié.")}</p>
        <ul className="divide-y divide-trait rounded-2xl bg-white px-4">
          {licence.filieres.map((f) => (
            <li key={f.id} className="flex items-baseline justify-between gap-4 py-3">
              <span>{f.nom} <span className="text-sm whitespace-nowrap text-doux">(× {String(f.coefficients[serie]).replace('.', ',')})</span></span>
              <strong>{note === null ? '–' : enNote(Math.round(note * f.coefficients[serie] * 100) / 100)}</strong>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-doux">{t("Coefficients de {annee}. L'ENSET propose seulement les sciences économiques et gestion.", { annee: licence.annee })}</p>
        <SourceSecondaire />
        <Liens sources={sources.filter((s) => s.id === licence.source)} />
      </Section>

      <Section titre={t('Classes préparatoires (CPGE)')}><SansSeuilCpge /></Section>

      <Section titre={t('Pas de seuil publié')}>
        <Bientot>{t('Pas de seuil publié : la présélection se fait selon les places et le classement des candidats.')}</Bientot>
        <div className="mt-2"><Pile>
          {sans.map((s) => <Link key={s.vers} to={s.vers} className="flex min-h-12 items-center rounded-2xl bg-white px-4 font-medium text-majorelle">{s.nom}</Link>)}
        </Pile></div>
      </Section>
    </>
  );
}
