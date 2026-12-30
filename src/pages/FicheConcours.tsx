import { ExternalLink } from 'lucide-react';
import { useParams } from 'react-router';
import { Bandeau, Bientot, Donnee, Donnees, EnGros, LigneEcole, Pile, Section, Sources } from '../composants/base.tsx';
import { Mots } from '../composants/Mots.tsx';
import { Seuils } from '../composants/Seuils.tsx';
import { Session } from '../composants/Session.tsx';
import { majuscule, t } from '../langue/langue.ts';
import { cibleSeuils, concours, domaines, ecolesDuConcours } from '../modele/catalogue.ts';
import { Introuvable } from './Introuvable.tsx';

export function FicheConcours() {
  const fiche = concours.get(useParams().id ?? '');
  if (!fiche) return <Introuvable />;
  const ses = ecolesDuConcours(fiche);
  const seuils = cibleSeuils(fiche);
  return (
    <>
      <Bandeau fiche={fiche} domaine={domaines.get(ses[0]?.domaines[0] ?? '')} surtitre={majuscule(t('concours'))} titre={fiche.nom} />
      <EnGros texte={fiche.en_gros} />
      <Section titre={t('Comment ça se passe')}>
        <Donnees>
          <Donnee
            nom={t('Épreuves')}
            info={fiche.epreuves}
            afficher={(v) => <ul className="list-disc ps-5">{v.map((e) => <li key={e}><Mots>{e}</Mots></li>)}</ul>}
          />
          <Donnee nom={t('Déroulement')} info={fiche.modalites} />
        </Donnees>
      </Section>
      {seuils && <Section titre={t('Présélection')}><Seuils fiche={seuils} /></Section>}
      <Section titre={t('Dates')}>
        {fiche.sessions.length === 0 && <Bientot>{t('Les dates officielles restent à vérifier.')}</Bientot>}
        {fiche.sessions.map((s) => (
          <Session key={s.annee} session={s} />
        ))}
      </Section>
      <Section titre={t('Écoles concernées')}>
        <Pile>{ses.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile>
      </Section>
      {fiche.lien_officiel && (
        <div className="px-5 py-4">
          <a href={fiche.lien_officiel} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-majorelle px-5 font-semibold text-white">
            {t("Ouvrir le site d'inscription")} <ExternalLink aria-hidden className="size-4" />
          </a>
        </div>
      )}
      <Sources fiche={fiche} />
    </>
  );
}
