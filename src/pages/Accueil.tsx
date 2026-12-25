import { Settings } from 'lucide-react';
import { Link } from 'react-router';
import { Bientot, enDate, Etoile, LigneEcole, LigneFiche, LigneMetier, Pile, Section } from '../composants/base.tsx';
import { catalogue, domaines, ecoles, ficheDeLaSemaine, prochainesEcheances } from '../modele/catalogue.ts';
import { useSuivi } from '../suivi/suivi.ts';

export function Accueil() {
  const suivi = useSuivi();
  const elements = catalogue.checklist.groupes.flatMap((g) => g.elements);
  const faits = elements.filter((e) => suivi.coches.includes(e.id)).length;
  const nbEcoles = Object.keys(suivi.ecoles).length;
  const aRepondu = suivi.reponses.length > 0;
  const semaine = ficheDeLaSemaine();
  const echeances = prochainesEcheances().slice(0, 3);

  return (
    <>
      <header className="relative overflow-hidden bg-majorelle px-5 pt-5 pb-8 text-white sm:rounded-b-3xl">
        <Etoile className="absolute -right-14 -bottom-20 size-64 opacity-10" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <p className="font-titre text-lg font-semibold">Mon Orientation</p>
            <Link to="/reglages" aria-label="Réglages et sauvegarde" className="-mr-2 grid size-11 place-items-center">
              <Settings aria-hidden className="size-5" />
            </Link>
          </div>
          <h1 className="mt-6 max-w-xs text-3xl leading-tight font-bold tracking-tight">Prends le temps de découvrir ce qui te plaît</h1>
          <Link to="/explorer" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-safran px-6 font-semibold text-encre">
            Explorer les domaines
          </Link>
        </div>
      </header>

      <Section titre="Questionnaire découverte">
        <div className="rounded-2xl bg-white p-4">
          <p className="font-semibold">Qu'est-ce qui pourrait te plaire ?</p>
          <p className="mt-1 text-doux">
            {aRepondu ? 'Tu peux changer tes réponses quand tu veux.' : 'Dix questions, moins de dix minutes, aucune mauvaise réponse.'}
          </p>
          <Link
            to={aRepondu ? '/questionnaire/pistes' : '/questionnaire/1'}
            className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-majorelle px-6 font-semibold text-white"
          >
            {aRepondu ? 'Voir mes pistes' : 'Commencer le questionnaire'}
          </Link>
          {aRepondu && (
            <Link to="/questionnaire/1" className="mt-1 flex min-h-11 items-center justify-center font-medium text-majorelle">
              Revoir les questions
            </Link>
          )}
        </div>
      </Section>

      <Section titre="Où j'en suis">
        <Link to="/checklist" className="block rounded-2xl bg-white p-4">
          <span className="flex justify-between gap-3">
            <span className="font-semibold">Checklist</span>
            <span className="text-doux">{faits} sur {elements.length}</span>
          </span>
          <progress
            aria-label="Avancement de la checklist"
            value={faits}
            max={elements.length}
            className="mt-3 block h-2.5 w-full appearance-none overflow-hidden rounded-full bg-majorelle-clair [&::-moz-progress-bar]:bg-majorelle [&::-webkit-progress-bar]:bg-majorelle-clair [&::-webkit-progress-value]:bg-majorelle"
          />
        </Link>
        <Link to="/ma-liste" className="mt-2 flex justify-between gap-3 rounded-2xl bg-white p-4">
          <span className="font-semibold">Écoles dans ma liste</span>
          <span className="text-doux">{nbEcoles === 0 ? 'Aucune pour le moment' : nbEcoles}</span>
        </Link>
      </Section>

      <Section titre="Prochaines échéances">
        {echeances.length === 0 ? (
          <Bientot>Aucune date officielle à venir pour le moment. Elles apparaîtront ici dès leur publication.</Bientot>
        ) : (
          <Pile>
            {echeances.map((e) => (
              <LigneFiche
                key={`${e.concours.id}-${e.type}-${e.date}`}
                vers={`/concours/${e.concours.id}`}
                titre={e.concours.nom}
                sous={`${e.type[0]!.toUpperCase()}${e.type.slice(1)} : ${e.limite ? "jusqu'au " : ''}${enDate(e.date)}`}
                domaine={domaines.get(ecoles.get(e.concours.ecoles[0]!)!.domaines[0]!)}
              />
            ))}
          </Pile>
        )}
        <Link to="/agenda" className="mt-3 inline-flex min-h-11 items-center font-medium text-majorelle">Voir tout l'agenda</Link>
      </Section>

      {semaine && (
        <Section titre="La fiche de la semaine">
          {semaine.genre === 'metier' ? <LigneMetier metier={semaine.fiche} /> : <LigneEcole ecole={semaine.fiche} />}
        </Section>
      )}
    </>
  );
}
