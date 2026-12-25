import { Link } from 'react-router';
import { AVerifier, Donnee, Donnees, Haut, LigneFiche, Section, Sources, Texte, Titre } from '../composants/base.tsx';
import { Mots } from '../composants/Mots.tsx';
import { annees, t } from '../langue/langue.ts';
import { catalogue } from '../modele/catalogue.ts';

const { apresBac } = catalogue;
const plusLong = Math.max(...apresBac.diplomes.map((d) => d.annees.valeur?.max ?? 0));

export function ApresBac() {
  return (
    <>
      <Haut />
      <Titre sous={apresBac.intro}>{t('Comment ça marche après le bac au Maroc')}</Titre>

      <Section titre={t('Les grandes voies')}>
        <div className="grid gap-3">
          {apresBac.voies.map((v) => (
            <article key={v.id} className="rounded-2xl bg-white px-4 pt-4 pb-1">
              <h3 className="text-lg font-semibold">{v.titre}</h3>
              <p className="mt-1"><Mots>{v.en_gros}</Mots></p>
              <dl className="mt-2">
                <Donnee nom={t('Pour y entrer')} info={v.acces} />
                <Donnee nom={t('Combien de temps')} info={v.duree} />
                <Donnee nom={t('Et après')} info={v.ensuite} />
              </dl>
              {v.types.length > 0 && (
                <Link to={`/carte?${v.types.map((x) => `type=${x}`).join('&')}`} className="mb-2 inline-flex min-h-11 items-center font-medium text-majorelle">
                  {t('Voir ces écoles sur la carte')}
                </Link>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section titre={t("Combien d'années pour chaque diplôme")}>
        <p className="mb-3 text-doux">{t("Nombre d'années après le bac.")}</p>
        <Donnees>
          {apresBac.diplomes.map((d) => (
            <div key={d.id} className="border-b border-trait py-3 last:border-0">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="font-medium"><Mots>{d.nom}</Mots></dt>
                <dd className="shrink-0 text-doux">{d.annees.valeur ? annees(d.annees.valeur.min, d.annees.valeur.max) : <AVerifier />}</dd>
              </div>
              {d.annees.valeur && (
                <div aria-hidden className="mt-2 h-2 rounded-full bg-majorelle" style={{ width: `${(d.annees.valeur.max / plusLong) * 100}%` }} />
              )}
              {d.annees.note && <dd className="mt-1.5 text-sm text-doux">{d.annees.note}</dd>}
            </div>
          ))}
        </Donnees>
      </Section>

      <Section titre={t("Les étapes pour s'inscrire")}>
        <ol className="grid gap-3">
          {apresBac.etapes.map((e, i) => (
            <li key={e.id} className="flex gap-3 rounded-2xl bg-white p-4">
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-majorelle-clair font-semibold text-majorelle">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <h3 className="pt-0.5 text-lg font-semibold">{e.titre}</h3>
                <div className="mt-1"><Texte info={e.texte} /></div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <div className="px-5 py-4">
        <LigneFiche vers="/glossaire" titre={t('Glossaire')} sous={t('Les mots des études, expliqués simplement')} />
      </div>
      <Sources fiche={apresBac} />
    </>
  );
}
