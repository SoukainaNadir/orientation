import { useSearchParams } from 'react-router';
import { Haut, LigneEcole, LigneMetier, LigneReseau, Pile, Section, Titre } from '../composants/base.tsx';
import { t } from '../langue/langue.ts';
import { catalogue } from '../modele/catalogue.ts';

export function ListeMetiers() {
  const [parametres] = useSearchParams();
  const moinsConnus = parametres.has('moins-connus');
  const liste = catalogue.metiers.filter((m) => !moinsConnus || m.moins_connu);
  return (
    <>
      <Haut />
      <Titre sous={t("D'autres fiches s'ajoutent au fur et à mesure.")}>{moinsConnus ? t('Métiers moins connus') : t('Tous les métiers')}</Titre>
      <div className="px-5"><Pile>{liste.map((m) => <LigneMetier key={m.id} metier={m} />)}</Pile></div>
    </>
  );
}

export function ListeEcoles() {
  return (
    <>
      <Haut />
      <Titre sous={t("D'autres fiches s'ajoutent au fur et à mesure.")}>{t('Toutes les écoles')}</Titre>
      <Section titre={t("Réseaux d'écoles")}><Pile>{catalogue.reseaux.map((r) => <LigneReseau key={r.id} reseau={r} />)}</Pile></Section>
      <div className="px-5 py-4"><Pile>{catalogue.ecoles.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile></div>
    </>
  );
}
