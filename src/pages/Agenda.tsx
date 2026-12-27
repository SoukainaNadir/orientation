import { useState } from 'react';
import { Link } from 'react-router';
import { AVerifier, Bientot, DatesIndicatives, OngletsAgenda, Pile, Section, Titre } from '../composants/base.tsx';
import { majuscule, t, virgule } from '../langue/langue.ts';
import { catalogue, ecoles, ecolesDuConcours, reseaux, trouver } from '../modele/catalogue.ts';
import { estDatee, estPassee, periode, type Etape } from '../modele/etapes.ts';
import type { Concours } from '../modele/schemas.ts';
import { useSuivi } from '../suivi/suivi.ts';

type Session = { concours: Concours; annee: string; etapes: Etape[] };

const premiere = (s: Session) => s.etapes.flatMap((e) => e.debut.valeur ?? e.fin.valeur ?? []).sort()[0] ?? '';
const parDate = (a: Session, b: Session) => premiere(a).localeCompare(premiere(b));
const nomsEcoles = (c: Concours) => [...trouver(reseaux, c.reseaux ?? []), ...trouver(ecoles, c.ecoles)].map((e) => e.sigle ?? e.nom).join(virgule);

export function Agenda() {
  const suivi = useSuivi();
  const [maListe, setMaListe] = useState(false);
  const visibles = catalogue.concours.filter((c) => !maListe || ecolesDuConcours(c).some((e) => suivi.ecoles[e.id]));
  const sessions = visibles.flatMap((c) => c.sessions.filter((s) => estDatee(s.etapes)).map((s): Session => ({ concours: c, ...s })));
  const aVenir = sessions.filter((s) => !estPassee(s.etapes)).sort(parDate);
  const passees = sessions.filter((s) => estPassee(s.etapes)).sort(parDate);
  const sansDate = visibles.filter((c) => !sessions.some((s) => s.concours === c));

  return (
    <>
      <Titre sous={t("Les dates viennent des avis officiels. Vérifie toujours sur le site de l'école.")}>{t('Agenda')}</Titre>
      <OngletsAgenda />
      <label className="mx-5 flex min-h-12 items-center gap-3">
        <input type="checkbox" checked={maListe} onChange={(e) => setMaListe(e.target.checked)} className="size-6 accent-majorelle" />
        {t('Seulement les écoles de ma liste')}
      </label>

      {visibles.length === 0 ? (
        <div className="px-5 py-4"><Bientot>{t('Aucun concours pour les écoles de ta liste.')}</Bientot></div>
      ) : (
        <Section titre={t('À venir')}>
          {aVenir.length ? <Pile>{aVenir.map(carte)}</Pile> : <Bientot>{t('Aucune date officielle à venir pour le moment. Elles apparaîtront ici dès leur publication.')}</Bientot>}
        </Section>
      )}
      {passees.length > 0 && (
        <Section titre={t('Dates passées')}>
          <p className="mb-3 text-doux">{t('Elles donnent une idée de la période. Les prochaines peuvent changer.')}</p>
          <Pile>{passees.map(carte)}</Pile>
        </Section>
      )}
      {sansDate.length > 0 && (
        <Section titre={t('Sans date officielle')}>
          <Pile>
            {sansDate.map((c) => (
              <Link key={c.id} to={`/concours/${c.id}`} className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4">
                <span>
                  <span className="block font-semibold">{c.nom}</span>
                  <span className="text-sm text-doux">{nomsEcoles(c)}</span>
                </span>
                <AVerifier />
              </Link>
            ))}
          </Pile>
        </Section>
      )}
    </>
  );
}

const carte = (s: Session) => (
  <Link key={`${s.concours.id}-${s.annee}`} to={`/concours/${s.concours.id}`} className="block rounded-2xl bg-white p-4">
    <h3 className="font-semibold">{s.concours.nom}</h3>
    <p className="text-sm text-doux">{nomsEcoles(s.concours)}</p>
    {estPassee(s.etapes) && <DatesIndicatives annee={s.annee} />}
    <dl className="mt-1">
      {s.etapes.map((e) => (
        <div key={e.type} className="flex flex-wrap justify-between gap-x-4 border-t border-trait py-2">
          <dt className="text-doux">{majuscule(t(e.type))}</dt>
          <dd className="font-medium">{periode(e) ?? <AVerifier />}</dd>
        </div>
      ))}
    </dl>
  </Link>
);
