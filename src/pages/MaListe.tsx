import { Link } from 'react-router';
import { LigneEcole, Titre } from '../composants/base.tsx';
import { t } from '../langue/langue.ts';
import { ecoles } from '../modele/catalogue.ts';
import { STATUTS, useSuivi } from '../suivi/suivi.ts';
import { SuiviEcole } from './FicheEcole.tsx';

export function MaListe() {
  const suivi = useSuivi();
  const liste = Object.entries(suivi.ecoles)
    .flatMap(([id, s]) => {
      const ecole = ecoles.get(id);
      return ecole ? [{ ecole, ...s }] : [];
    })
    .sort((a, b) => a.ajoute_le.localeCompare(b.ajoute_le));

  if (liste.length === 0)
    return (
      <>
        <Titre>{t('Ma liste')}</Titre>
        <div className="px-5">
          <p>{t('Ajoute ici les écoles qui te plaisent, pour les retrouver et suivre tes candidatures.')}</p>
          <Link to="/ecoles" className="mt-5 inline-flex min-h-12 items-center rounded-full bg-majorelle px-6 font-semibold text-white">{t('Voir les écoles')}</Link>
        </div>
      </>
    );

  return (
    <>
      <Titre sous={t('Tout reste sur ce téléphone.')}>{t('Ma liste')}</Titre>
      {liste.length > 1 && (
        <Link to="/comparateur?liste=oui" className="mx-5 mb-5 inline-flex min-h-12 items-center rounded-full bg-majorelle px-6 font-semibold text-white">
          {t('Comparer ces écoles')}
        </Link>
      )}
      {STATUTS.map((statut) => {
        const groupe = liste.filter((l) => l.statut === statut);
        if (groupe.length === 0) return null;
        return (
          <section key={statut} className="px-5 pb-5">
            <h2 className="mb-2 text-lg font-semibold">{t(statut)}</h2>
            <div className="grid gap-3">
              {groupe.map(({ ecole, note }) => (
                <div key={ecole.id} className="overflow-hidden rounded-2xl bg-white">
                  <LigneEcole ecole={ecole} />
                  <details className="border-t border-trait px-4 py-1">
                    <summary className="flex min-h-11 items-center text-sm font-medium text-majorelle">
                      <span className="truncate">{note ? t('Note : {note}', { note }) : t('Statut et notes')}</span>
                    </summary>
                    <div className="pt-1 pb-3"><SuiviEcole id={ecole.id} /></div>
                  </details>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
