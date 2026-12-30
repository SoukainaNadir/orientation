import { Settings } from 'lucide-react';
import { Link } from 'react-router';
import { Etoile, LigneFiche, Pile, Section } from '../composants/base.tsx';
import { EnCeMoment } from '../composants/EnCeMoment.tsx';
import { changerLangue, enArabe, enDate, enNote, majuscule, t } from '../langue/langue.ts';
import { catalogue, domaines, ecoles, prochainesEcheances } from '../modele/catalogue.ts';
import { notePreselection } from '../modele/preselection.ts';
import { useSuivi } from '../suivi/suivi.ts';

export function Accueil() {
  const suivi = useSuivi();
  const elements = catalogue.checklist.groupes.flatMap((g) => g.elements);
  const faits = elements.filter((e) => suivi.coches.includes(e.id)).length;
  // Une école retirée de l'application reste dans le suivi, sans fiche.
  const nbEcoles = Object.keys(suivi.ecoles).filter((id) => ecoles.has(id)).length;
  const aRepondu = suivi.reponses.length > 0;
  const note = notePreselection(suivi.notes);
  const echeances = prochainesEcheances().slice(0, 3);

  return (
    <>
      <header className="relative overflow-hidden bg-majorelle px-5 pt-5 pb-8 text-white sm:rounded-b-3xl">
        <Etoile className="absolute -end-14 -bottom-20 size-64 opacity-10" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <p className="font-titre text-lg font-semibold">{t('Mon Orientation')}</p>
            <div className="-me-2 flex items-center gap-1">
              <button
                type="button"
                lang={enArabe ? 'fr' : 'ar'}
                onClick={() => changerLangue(enArabe ? 'fr' : 'ar')}
                className="min-h-11 px-2"
              >
                <span className="block rounded-full border border-white/60 px-3 py-1 text-sm font-medium">{enArabe ? 'Français' : 'العربية'}</span>
              </button>
              <Link to="/reglages" aria-label={t('Réglages et sauvegarde')} className="grid size-11 place-items-center">
                <Settings aria-hidden className="size-5" />
              </Link>
            </div>
          </div>
          <h1 className="mt-6 max-w-xs text-3xl leading-tight font-bold tracking-tight">{t('Prends le temps de découvrir ce qui te plaît')}</h1>
          <Link to="/explorer" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-safran px-6 font-semibold text-encre">
            {t('Explorer les domaines')}
          </Link>
        </div>
      </header>

      <Section titre={t('En ce moment')}>
        <EnCeMoment />
        {echeances.length > 0 && (
          <div className="mt-4">
            <h3 className="mb-2 font-semibold">{t('Prochaines échéances')}</h3>
            <Pile>
              {echeances.map((e) => (
                <LigneFiche
                  key={`${e.concours.id}-${e.type}-${e.date}`}
                  vers={`/concours/${e.concours.id}`}
                  titre={e.concours.nom}
                  sous={`${majuscule(t(e.type))}${enArabe ? '' : ' '}: ${e.limite ? t("Jusqu'au {fin}", { fin: enDate(e.date) }) : enDate(e.date)}`}
                  domaine={domaines.get(ecoles.get(e.concours.ecoles[0]!)!.domaines[0]!)}
                />
              ))}
            </Pile>
          </div>
        )}
        <Link to="/agenda" className="mt-3 inline-flex min-h-11 items-center font-medium text-majorelle">{t("Voir tout l'agenda")}</Link>
      </Section>

      <Section titre={t('Calcule ta note de présélection')}>
        <div className="rounded-2xl bg-white p-4">
          {note === null ? (
            <p>{t("Avec ta note de l'examen régional et une estimation pour l'examen national, compare-toi aux seuils des années passées.")}</p>
          ) : (
            <p className="text-lg">{t('Ta note estimée :')} <strong>{enNote(note)}</strong></p>
          )}
          <Link to="/calculateur" className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-majorelle px-6 font-semibold text-white">
            {note === null ? t('Ouvrir le calculateur') : t('Voir les concours')}
          </Link>
        </div>
      </Section>

      <Section titre={t('Questionnaire découverte')}>
        <div className="rounded-2xl bg-white p-4">
          <p className="font-semibold">{t("Qu'est-ce qui pourrait te plaire ?")}</p>
          <p className="mt-1 text-doux">
            {aRepondu ? t('Tu peux changer tes réponses quand tu veux.') : t('Dix questions, moins de dix minutes, aucune mauvaise réponse.')}
          </p>
          <Link
            to={aRepondu ? '/questionnaire/pistes' : '/questionnaire/1'}
            className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-majorelle px-6 font-semibold text-white"
          >
            {aRepondu ? t('Voir mes pistes') : t('Commencer le questionnaire')}
          </Link>
          {aRepondu && (
            <Link to="/questionnaire/1" className="mt-1 flex min-h-11 items-center justify-center font-medium text-majorelle">
              {t('Revoir les questions')}
            </Link>
          )}
        </div>
      </Section>

      <Section titre={t("Où j'en suis")}>
        <Link to="/checklist" className="block rounded-2xl bg-white p-4">
          <span className="flex justify-between gap-3">
            <span className="font-semibold">{t('Checklist')}</span>
            <span className="text-doux">{t('{faits} sur {total}', { faits, total: elements.length })}</span>
          </span>
          <progress
            aria-label={t('Avancement de la checklist')}
            value={faits}
            max={elements.length}
            className="mt-3 block h-2.5 w-full appearance-none overflow-hidden rounded-full bg-majorelle-clair [&::-moz-progress-bar]:bg-majorelle [&::-webkit-progress-bar]:bg-majorelle-clair [&::-webkit-progress-value]:bg-majorelle"
          />
        </Link>
        <Link to="/ma-liste" className="mt-2 flex justify-between gap-3 rounded-2xl bg-white p-4">
          <span className="font-semibold">{t('Écoles dans ma liste')}</span>
          <span className="text-doux">{nbEcoles === 0 ? t('Aucune pour le moment') : nbEcoles}</span>
        </Link>
      </Section>

      <Section titre={t('Pour comprendre')}>
        <Pile>
          <LigneFiche vers="/apres-le-bac" titre={t('Comment ça marche après le bac au Maroc')} sous={t("Les grandes voies et les étapes pour s'inscrire")} />
          <LigneFiche vers="/glossaire" titre={t('Glossaire')} sous={t('Les mots des études, expliqués simplement')} />
        </Pile>
      </Section>
    </>
  );
}
