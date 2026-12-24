import { ExternalLink } from 'lucide-react';
import { useParams } from 'react-router';
import { AVerifier, DatesIndicatives, Bandeau, Bientot, Donnee, Donnees, LigneEcole, Pile, Section, Sources } from '../composants/base.tsx';
import { concours, domaines, ecoles, trouver } from '../modele/catalogue.ts';
import { estPassee, periode } from '../modele/etapes.ts';
import { Introuvable } from './Introuvable.tsx';

export function FicheConcours() {
  const fiche = concours.get(useParams().id ?? '');
  if (!fiche) return <Introuvable />;
  const ses = trouver(ecoles, fiche.ecoles);
  return (
    <>
      <Bandeau fiche={fiche} domaine={domaines.get(ses[0]?.domaines[0] ?? '')} surtitre="Concours" titre={fiche.nom} />
      <Section titre="Comment ça se passe">
        <Donnees>
          <Donnee
            nom="Épreuves"
            info={fiche.epreuves}
            afficher={(v) => <ul className="list-disc pl-5">{v.map((e) => <li key={e}>{e}</li>)}</ul>}
          />
          <Donnee nom="Déroulement" info={fiche.modalites} />
        </Donnees>
      </Section>
      <Section titre="Dates">
        {fiche.sessions.length === 0 && <Bientot>Les dates officielles restent à vérifier.</Bientot>}
        {fiche.sessions.map((s) => (
          <div key={s.annee} className="mb-3 rounded-2xl bg-white px-4 py-3">
            <h3 className="font-semibold">Session {s.annee}</h3>
            {estPassee(s.etapes) && <DatesIndicatives annee={s.annee} />}
            <dl className="mt-1">
              {s.etapes.map((e) => (
                <div key={e.type} className="flex flex-wrap justify-between gap-x-4 border-t border-trait py-2.5">
                  <dt className="text-doux first-letter:uppercase">{e.type}</dt>
                  <dd className="font-medium">{periode(e) ?? <AVerifier />}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </Section>
      <Section titre="Écoles concernées">
        <Pile>{ses.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile>
      </Section>
      {fiche.lien_officiel && (
        <div className="px-5 py-4">
          <a href={fiche.lien_officiel} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-majorelle px-5 font-semibold text-white">
            Ouvrir le site d'inscription <ExternalLink aria-hidden className="size-4" />
          </a>
        </div>
      )}
      <Sources fiche={fiche} />
    </>
  );
}
