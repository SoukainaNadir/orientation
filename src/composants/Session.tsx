import { majuscule, t } from '../langue/langue.ts';
import { estPassee, periode } from '../modele/etapes.ts';
import type { Concours, Info } from '../modele/schemas.ts';
import { AVerifier, DatesIndicatives, SourceSecondaire } from './base.tsx';

/** Les étapes et les dates d'une session de concours. */
export function Session({ session: s }: { session: Concours['sessions'][number] }) {
  return (
    <div className="mb-3 rounded-2xl bg-white px-4 py-3">
      <h3 className="font-semibold">{t('Session {annee}', { annee: s.annee })}</h3>
      {estPassee(s.etapes) && <DatesIndicatives annee={s.annee} />}
      {s.etapes.flatMap((e): Info<string>[] => [e.debut, e.fin]).some((i) => i.secondaire) && <SourceSecondaire />}
      <dl className="mt-1">
        {s.etapes.map((e) => (
          <div key={e.type} className="flex flex-wrap justify-between gap-x-4 border-t border-trait py-2.5">
            <dt className="text-doux">{majuscule(t(e.type))}</dt>
            <dd className="font-medium">{periode(e) ?? <AVerifier />}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
