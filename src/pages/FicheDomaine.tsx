import { useParams } from 'react-router';
import { Bandeau, Bientot, LigneEcole, LigneMetier, Pile, Section, Sources, Texte } from '../composants/base.tsx';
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
      <p className="px-5 pt-6 pb-2 text-lg">{domaine.resume}</p>
      <Section titre="Ce qu'on y étudie"><Texte info={domaine.etudes} /></Section>
      <Section titre="Matières utiles"><Texte info={domaine.matieres_utiles} afficher={(v) => <p>{v.join(', ')}.</p>} /></Section>
      <Section titre="Où travailler au Maroc"><Texte info={domaine.debouches} /></Section>
      <Section titre="Bon à savoir"><Texte info={domaine.idee_recue} /></Section>
      <Section titre="Métiers">
        {metiers.length ? <Pile>{metiers.map((m) => <LigneMetier key={m.id} metier={m} />)}</Pile> : <Bientot>Les premières fiches métiers arrivent bientôt.</Bientot>}
      </Section>
      <Section titre="Écoles">
        {ecoles.length ? <Pile>{ecoles.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile> : <Bientot>Les premières fiches écoles arrivent bientôt.</Bientot>}
      </Section>
      <Sources fiche={domaine} />
    </>
  );
}
