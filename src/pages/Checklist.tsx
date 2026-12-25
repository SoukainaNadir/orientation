import { OngletsAgenda, Section, Sources, Titre } from '../composants/base.tsx';
import { t } from '../langue/langue.ts';
import { catalogue } from '../modele/catalogue.ts';
import { basculerCoche, useSuivi } from '../suivi/suivi.ts';

export function Checklist() {
  const { coches } = useSuivi();
  const { checklist } = catalogue;
  return (
    <>
      <Titre sous={t('Avance à ton rythme, une case à la fois.')}>{t('Checklist')}</Titre>
      <OngletsAgenda />
      {checklist.groupes.map((g) => (
        <Section key={g.id} titre={g.titre}>
          {g.note && <p className="mb-3 text-sm text-doux">{g.note}</p>}
          <ul className="divide-y divide-trait rounded-2xl bg-white px-4">
            {g.elements.map((e) => {
              const fait = coches.includes(e.id);
              return (
                <li key={e.id}>
                  <label className="flex min-h-13 items-center gap-3 py-2.5">
                    <input type="checkbox" checked={fait} onChange={() => basculerCoche(e.id)} className="size-6 shrink-0 accent-majorelle" />
                    <span className={fait ? 'text-doux line-through' : ''}>{e.texte}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </Section>
      ))}
      <Sources fiche={checklist} />
    </>
  );
}
