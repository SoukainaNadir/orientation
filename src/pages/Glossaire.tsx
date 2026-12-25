import { Haut, Sources, Titre } from '../composants/base.tsx';
import { Mots } from '../composants/Mots.tsx';
import { comparer, t } from '../langue/langue.ts';
import { catalogue } from '../modele/catalogue.ts';

const { glossaire } = catalogue;
const termes = [...glossaire.termes].sort((a, b) => comparer(a.terme, b.terme));

export function Glossaire() {
  return (
    <>
      <Haut />
      <Titre sous={t('Dans les fiches, touche un mot souligné en pointillés pour voir son explication.')}>{t('Glossaire')}</Titre>
      <dl className="mx-5 divide-y divide-trait rounded-2xl bg-white px-4">
        {termes.map((m) => (
          <div key={m.id} className="py-4">
            <dt className="font-titre text-lg font-semibold">{m.terme}</dt>
            <dd className="mt-1"><Mots sauf={m.id}>{m.definition}</Mots></dd>
          </div>
        ))}
      </dl>
      <Sources fiche={glossaire} />
    </>
  );
}
