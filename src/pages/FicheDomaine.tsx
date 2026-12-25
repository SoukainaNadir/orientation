import { useParams } from 'react-router';
import { Bandeau, Bientot, EnGros, LigneEcole, LigneMetier, Pile, Section, Sources, Texte } from '../composants/base.tsx';
import { Mots } from '../composants/Mots.tsx';
import { t, virgule } from '../langue/langue.ts';
import { domaines, ecolesDuDomaine, metiersDuDomaine } from '../modele/catalogue.ts';
import { Introuvable } from './Introuvable.tsx';

export function FicheDomaine() {
  const domaine = domaines.get(useParams().id ?? '');
  if (!domaine) return <Introuvable />;
  const metiers = metiersDuDomaine(domaine.id);
  const ecoles = ecolesDuDomaine(domaine.id);
  return (
    <>
      <Bandeau fiche={domaine} domaine={domaine} titre={domaine.nom} />
      <EnGros texte={domaine.en_gros} sinon={domaine.resume} />
      <Section titre={t("Ce qu'on y étudie")}><Texte info={domaine.etudes} /></Section>
      <Section titre={t('Matières utiles')}><Texte info={domaine.matieres_utiles} afficher={(v) => <p><Mots>{`${v.join(virgule)}.`}</Mots></p>} /></Section>
      <Section titre={t('Où travailler au Maroc')}><Texte info={domaine.debouches} /></Section>
      <Section titre={t('Bon à savoir')}><Texte info={domaine.idee_recue} /></Section>
      <Section titre={t('Métiers')}>
        {metiers.length ? <Pile>{metiers.map((m) => <LigneMetier key={m.id} metier={m} />)}</Pile> : <Bientot>{t('Les premières fiches métiers arrivent bientôt.')}</Bientot>}
      </Section>
      <Section titre={t('Écoles')}>
        {ecoles.length ? <Pile>{ecoles.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile> : <Bientot>{t('Les premières fiches écoles arrivent bientôt.')}</Bientot>}
      </Section>
      <Sources fiche={domaine} />
    </>
  );
}
