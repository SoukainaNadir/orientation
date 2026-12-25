import { useParams } from 'react-router';
import { apresLeBac, Bandeau, Bientot, Donnee, Donnees, EnGros, Exemple, LigneEcole, Pile, Section, Sources, Texte } from '../composants/base.tsx';
import { Mots } from '../composants/Mots.tsx';
import { t, virgule } from '../langue/langue.ts';
import { domaines, ecolesDuMetier, metiers, trouver } from '../modele/catalogue.ts';
import { Introuvable } from './Introuvable.tsx';

export function FicheMetier() {
  const metier = metiers.get(useParams().id ?? '');
  if (!metier) return <Introuvable />;
  const ecoles = ecolesDuMetier(metier.id);
  const ses = trouver(domaines, metier.domaines);
  return (
    <>
      <Bandeau fiche={metier} domaine={ses[0]} surtitre={ses.map((d) => d.nom).join(virgule)} titre={metier.nom} />
      <EnGros texte={metier.en_gros} sinon={metier.resume} />
      {metier.journee_type && (
        <Section titre={t('Une journée type')}>
          <Exemple />
          <ol className="rounded-2xl bg-white px-4">
            {metier.journee_type.map((j) => (
              <li key={j.moment} className="border-b border-trait py-3 last:border-0">
                <p className="text-sm font-medium text-majorelle">{j.moment}</p>
                <p><Mots>{j.texte}</Mots></p>
              </li>
            ))}
          </ol>
        </Section>
      )}
      {metier.a_aimer && (
        <Section titre={t("Ce qu'il faut aimer")}>
          <Exemple />
          <ul className="grid gap-2">
            {metier.a_aimer.map((a) => <li key={a} className="rounded-2xl bg-white px-4 py-3">{a}</li>)}
          </ul>
        </Section>
      )}
      <Section titre={t('Les études')}>
        <Donnees>
          {metier.annees_etudes && <Donnee nom={t("Combien d'années d'études")} info={metier.annees_etudes} afficher={apresLeBac} />}
          <Donnee nom={t('Le parcours')} info={metier.etudes} />
        </Donnees>
      </Section>
      <Section titre={t('Au quotidien')}>
        <Texte info={metier.quotidien} afficher={(v) => (
          <ul className="list-disc space-y-1.5 ps-5 marker:text-majorelle">{v.map((q) => <li key={q}><Mots>{q}</Mots></li>)}</ul>
        )} />
      </Section>
      <Section titre={t('Où travailler au Maroc')}><Texte info={metier.debouches} /></Section>
      <Section titre={t('Bon à savoir')}><Texte info={metier.bon_a_savoir} /></Section>
      <Section titre={t('Qualités utiles')}>
        <Texte info={metier.qualites} afficher={(v) => (
          <ul className="flex flex-wrap gap-2">
            {v.map((q) => <li key={q} className="rounded-full bg-majorelle-clair px-3 py-1.5 font-medium">{q}</li>)}
          </ul>
        )} />
      </Section>
      <Section titre={t('Écoles qui y mènent')}>
        {ecoles.length ? <Pile>{ecoles.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile> : <Bientot>{t('Les écoles seront ajoutées bientôt.')}</Bientot>}
      </Section>
      <Sources fiche={metier} />
    </>
  );
}
