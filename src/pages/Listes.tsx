import { useSearchParams } from 'react-router';
import { LigneEcole, LigneMetier, Pile, Retour, Titre } from '../composants/base.tsx';
import { catalogue } from '../modele/catalogue.ts';

const Haut = () => <div className="bg-majorelle px-5 py-1 text-white"><Retour /></div>;

export function ListeMetiers() {
  const [parametres] = useSearchParams();
  const moinsConnus = parametres.has('moins-connus');
  const liste = catalogue.metiers.filter((m) => !moinsConnus || m.moins_connu);
  return (
    <>
      <Haut />
      <Titre sous="D'autres fiches s'ajoutent au fur et à mesure.">{moinsConnus ? 'Métiers moins connus' : 'Tous les métiers'}</Titre>
      <div className="px-5"><Pile>{liste.map((m) => <LigneMetier key={m.id} metier={m} />)}</Pile></div>
    </>
  );
}

export function ListeEcoles() {
  return (
    <>
      <Haut />
      <Titre sous="D'autres fiches s'ajoutent au fur et à mesure.">Toutes les écoles</Titre>
      <div className="px-5"><Pile>{catalogue.ecoles.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile></div>
    </>
  );
}
