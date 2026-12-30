import { Search } from 'lucide-react';
import { Link, useSearchParams } from 'react-router';
import { Bientot, EcolesParVoie, LigneFiche, LigneMetier, LigneReseau, Pile, Section, Titre } from '../composants/base.tsx';
import { IconeDomaine } from '../composants/icones.tsx';
import { compter, t } from '../langue/langue.ts';
import { catalogue, rechercher } from '../modele/catalogue.ts';

export function Explorer() {
  const [parametres, changer] = useSearchParams();
  const requete = parametres.get('q') ?? '';
  const resultats = requete.trim() ? rechercher(requete) : null;
  const vide = resultats && !resultats.domaines.length && !resultats.metiers.length && !resultats.ecoles.length && !resultats.reseaux.length;

  return (
    <>
      <Titre sous={t('Tous les domaines, par ordre alphabétique.')}>{t('Explorer')}</Titre>
      <div className="px-5 pb-3">
        <label className="flex items-center gap-3 rounded-full border border-trait bg-white px-4 focus-within:border-majorelle">
          <Search aria-hidden className="size-5 shrink-0 text-doux" />
          <span className="sr-only">{t('Rechercher')}</span>
          <input
            type="search"
            value={requete}
            onChange={(e) => changer(e.target.value ? { q: e.target.value } : {}, { replace: true })}
            placeholder={t('Un métier, une école, une ville')}
            className="h-12 w-full bg-transparent text-base outline-none placeholder:text-doux"
          />
        </label>
      </div>

      {vide && (
        <div className="px-5 py-3"><Bientot>{t('Rien pour « {requete} » pour le moment. Essaie un mot plus court.', { requete })}</Bientot></div>
      )}
      {resultats && resultats.domaines.length > 0 && (
        <Section titre={t('Domaines')}>
          <Pile>{resultats.domaines.map((d) => <LigneFiche key={d.id} vers={`/domaines/${d.id}`} titre={d.nom} sous={d.resume} domaine={d} />)}</Pile>
        </Section>
      )}
      {resultats && resultats.metiers.length > 0 && (
        <Section titre={t('Métiers')}><Pile>{resultats.metiers.map((m) => <LigneMetier key={m.id} metier={m} />)}</Pile></Section>
      )}
      {resultats && resultats.ecoles.length + resultats.reseaux.length > 0 && (
        <Section titre={t('Écoles')}>
          <div className="grid gap-6">
            {resultats.reseaux.length > 0 && <Pile>{resultats.reseaux.map((r) => <LigneReseau key={r.id} reseau={r} />)}</Pile>}
            <EcolesParVoie ecoles={resultats.ecoles} />
          </div>
        </Section>
      )}

      {!resultats && (
        <>
          <ul className="grid grid-cols-2 gap-2.5 px-5 pt-2 sm:grid-cols-3">
            {catalogue.domaines.map((d) => (
              <li key={d.id}>
                <Link
                  to={`/domaines/${d.id}`}
                  className="flex h-full min-h-32 flex-col justify-between gap-4 rounded-2xl p-4 text-white"
                  style={{ backgroundColor: d.couleur }}
                >
                  <IconeDomaine nom={d.icone} className="size-7" />
                  <span className="font-titre text-lg leading-tight font-semibold">{d.nom}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Section titre={t("Les écoles, selon la façon d'y entrer")}>
            <Pile>{catalogue.voies.voies.map((v) => <LigneFiche key={v.id} vers={`/ecoles?voie=${v.id}`} titre={v.nom} sous={v.critere} />)}</Pile>
          </Section>
          <Section titre={t('Autres entrées')}>
            <Pile>
              <LigneFiche vers="/apres-le-bac" titre={t('Comment ça marche après le bac au Maroc')} sous={t("Les grandes voies et les étapes pour s'inscrire")} />
              <LigneFiche vers="/glossaire" titre={t('Glossaire')} sous={t('Les mots des études, expliqués simplement')} />
              <LigneFiche vers="/metiers" titre={t('Tous les métiers')} sous={compter(catalogue.metiers.length, 'fiche')} />
              <LigneFiche vers="/metiers?moins-connus" titre={t('Métiers moins connus')} sous={t('Pour élargir tes idées')} />
              <LigneFiche vers="/comparateur" titre={t('Comparer les écoles')} sous={t('Un tableau à filtrer et à trier')} />
              <LigneFiche vers="/ecoles" titre={t('Toutes les écoles')} sous={compter(catalogue.ecoles.length, 'fiche')} />
            </Pile>
          </Section>
        </>
      )}
    </>
  );
}
