import { useParams } from 'react-router';
import { Bandeau, Bientot, Donnee, Donnees, LigneEcole, Pile, Section, Sources } from '../composants/base.tsx';
import { domaines, ecolesDuMetier, metiers, trouver } from '../modele/catalogue.ts';
import { Introuvable } from './Introuvable.tsx';

export function FicheMetier() {
  const metier = metiers.get(useParams().id ?? '');
  if (!metier) return <Introuvable />;
  const ecoles = ecolesDuMetier(metier.id);
  const ses = trouver(domaines, metier.domaines);
  return (
    <>
      <Bandeau fiche={metier} domaine={ses[0]} surtitre={ses.map((d) => d.nom).join(', ')} titre={metier.nom} />
      <p className="px-5 pt-6 pb-2 text-lg">{metier.resume}</p>
      <Section titre="Au quotidien">
        <ul className="list-disc space-y-1.5 pl-5 marker:text-majorelle">{metier.quotidien.map((q) => <li key={q}>{q}</li>)}</ul>
        <p className="mt-4 text-doux">{metier.bon_a_savoir}</p>
      </Section>
      <Section titre="Qualités utiles"><ul className="flex flex-wrap gap-2">
          {metier.qualites.map((q) => <li key={q} className="rounded-full bg-majorelle-clair px-3 py-1.5 font-medium">{q}</li>)}
        </ul></Section>
      <Section titre="Études nécessaires"><Donnees><Donnee nom="Au Maroc" info={metier.etudes} /></Donnees></Section>
      <Section titre="Écoles qui y mènent">
        {ecoles.length ? <Pile>{ecoles.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile> : <Bientot>Les écoles seront ajoutées bientôt.</Bientot>}
      </Section>
      <Sources fiche={metier} />
    </>
  );
}
