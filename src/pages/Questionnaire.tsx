import { Check } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Bientot, Haut, LigneFiche, Pile, Section, Titre } from '../composants/base.tsx';
import { IconeDomaine } from '../composants/icones.tsx';
import { enumerer, t } from '../langue/langue.ts';
import { catalogue } from '../modele/catalogue.ts';
import { pistes, type Piste } from '../modele/pistes.ts';
import { basculerReponse, effacerReponses, useSuivi } from '../suivi/suivi.ts';
import { Introuvable } from './Introuvable.tsx';

const { questions } = catalogue.questionnaire;
const principal = 'inline-flex min-h-12 items-center justify-center rounded-full bg-majorelle px-6 font-semibold text-white';
const second = 'inline-flex min-h-12 items-center px-3 font-medium text-majorelle';

export function Questionnaire() {
  const { etape } = useParams();
  if (!etape) return <Debut />;
  if (etape === 'pistes') return <Pistes />;
  const n = Number(etape);
  return questions[n - 1] ? <Question n={n} /> : <Introuvable />;
}

function Debut() {
  const { reponses } = useSuivi();
  return (
    <>
      <Haut />
      <Titre sous={t('{n} questions, moins de dix minutes.', { n: questions.length })}>{t('Questionnaire découverte')}</Titre>
      <div className="space-y-3 px-5">
        <p>{t("Choisis tout ce qui te parle, ou rien du tout. Il n'y a pas de mauvaise réponse, et tu peux passer une question.")}</p>
        <p>{t("À la fin, tu verras des domaines à explorer et pourquoi ils sont proposés. Ce sont des idées, pas un test officiel : aucun domaine n'est écarté.")}</p>
        <p className="text-doux">{t('Tes réponses restent sur ce téléphone.')}</p>
        <div className="flex flex-wrap gap-2 pt-3">
          <Link to="/questionnaire/1" className={principal}>{reponses.length ? t('Revoir les questions') : t('Commencer')}</Link>
          {reponses.length > 0 && <Link to="/questionnaire/pistes" className={second}>{t('Voir mes pistes')}</Link>}
        </div>
      </div>
    </>
  );
}

function Question({ n }: { n: number }) {
  const { reponses } = useSuivi();
  const question = questions[n - 1]!;
  const repondu = question.options.some((o) => reponses.includes(o.id));
  const derniere = n === questions.length;
  return (
    <>
      <Haut />
      <div className="px-5 pt-5">
        <p className="text-sm text-doux">{t('Question {n} sur {total}', { n, total: questions.length })}</p>
        <div aria-hidden className="mt-2 h-2 overflow-hidden rounded-full bg-majorelle-clair">
          <div className="h-full rounded-full bg-majorelle" style={{ width: `${(n / questions.length) * 100}%` }} />
        </div>
      </div>
      <fieldset className="px-5 pt-6">
        <legend className="contents"><h1 className="text-2xl leading-tight font-bold tracking-tight">{question.texte}</h1></legend>
        <p className="mt-1 mb-4 text-doux">{t('Plusieurs réponses possibles.')}</p>
        <div className="grid gap-2">
          {question.options.map((o) => (
            <label
              key={o.id}
              className="group flex min-h-13 items-center gap-3 rounded-2xl border-2 border-transparent bg-white px-4 py-2.5 has-checked:border-majorelle has-checked:bg-majorelle-clair has-focus-visible:outline-3 has-focus-visible:outline-safran"
            >
              <input type="checkbox" className="sr-only" checked={reponses.includes(o.id)} onChange={() => basculerReponse(o.id)} />
              <span className="flex-1 font-medium">{o.texte}</span>
              <Check aria-hidden className="invisible size-5 shrink-0 text-majorelle group-has-checked:visible" />
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex items-center justify-between gap-3 px-5 py-6">
        {n > 1 ? <Link to={`/questionnaire/${n - 1}`} className={second}>{t('Précédente')}</Link> : <span />}
        <Link to={`/questionnaire/${derniere ? 'pistes' : n + 1}`} className={principal}>
          {derniere ? t('Voir mes pistes') : repondu ? t('Suivante') : t('Passer')}
        </Link>
      </div>
    </>
  );
}

function Pistes() {
  const { reponses } = useSuivi();
  const [confirmer, setConfirmer] = useState(false);
  const { proches, autres } = pistes(reponses);
  return (
    <>
      <Haut />
      <Titre sous={t('Par ordre alphabétique. Ce sont des idées à explorer, pas un classement.')}>{t('Mes pistes')}</Titre>
      <div className="px-5 pb-2">
        {proches.length ? (
          <Pile>{proches.map((p) => <CartePiste key={p.domaine.id} piste={p} />)}</Pile>
        ) : (
          <Bientot>{t("Tu n'as pas encore choisi de réponse qui t'attire. Reviens aux questions quand tu veux.")}</Bientot>
        )}
      </div>
      <Section titre={t('Les autres domaines')}>
        <p className="mb-3 text-doux">{t('Ils restent ouverts : une fiche peut te surprendre.')}</p>
        <Pile>
          {autres.map(({ domaine: d }) => <LigneFiche key={d.id} vers={`/domaines/${d.id}`} titre={d.nom} sous={d.resume} domaine={d} />)}
        </Pile>
      </Section>
      <div className="flex flex-wrap items-center gap-2 px-5 py-4">
        <Link to="/questionnaire/1" className={principal}>{t('Changer mes réponses')}</Link>
        {reponses.length > 0 && !confirmer && <button type="button" onClick={() => setConfirmer(true)} className={second}>{t('Tout effacer')}</button>}
        {confirmer && (
          <>
            <button type="button" onClick={() => { effacerReponses(); setConfirmer(false); }} className={second}>{t('Effacer mes réponses')}</button>
            <button type="button" onClick={() => setConfirmer(false)} className={second}>{t('Annuler')}</button>
          </>
        )}
      </div>
    </>
  );
}

function CartePiste({ piste: { domaine, raisons, reserves } }: { piste: Piste }) {
  return (
    <Link to={`/domaines/${domaine.id}`} className="block rounded-2xl bg-white p-4">
      <h2 className="flex items-center gap-3 text-lg font-semibold">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl text-white" style={{ backgroundColor: domaine.couleur }}>
          <IconeDomaine nom={domaine.icone} className="size-5" />
        </span>
        {domaine.nom}
      </h2>
      <p className="mt-3 text-sm">{t('Tu as dit {raisons}.', { raisons: enumerer(raisons) })}</p>
      {reserves.length > 0 && <p className="mt-2 text-sm text-doux">{t('À regarder de près : tu as aussi dit {raisons}.', { raisons: enumerer(reserves) })}</p>}
    </Link>
  );
}
