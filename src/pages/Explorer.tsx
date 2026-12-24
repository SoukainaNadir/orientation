import { Search } from 'lucide-react';
import { Link, useSearchParams } from 'react-router';
import { Bientot, LigneEcole, LigneFiche, LigneMetier, Pile, Section, Titre } from '../composants/base.tsx';
import { IconeDomaine } from '../composants/icones.tsx';
import { catalogue, rechercher } from '../modele/catalogue.ts';

export function Explorer() {
  const [parametres, changer] = useSearchParams();
  const requete = parametres.get('q') ?? '';
  const resultats = requete.trim() ? rechercher(requete) : null;
  const vide = resultats && !resultats.domaines.length && !resultats.metiers.length && !resultats.ecoles.length;

  return (
    <>
      <Titre sous="Tous les domaines, par ordre alphabétique.">Explorer</Titre>
      <div className="px-5 pb-3">
        <label className="flex items-center gap-3 rounded-full border border-trait bg-white px-4 focus-within:border-majorelle">
          <Search aria-hidden className="size-5 shrink-0 text-doux" />
          <span className="sr-only">Rechercher</span>
          <input
            type="search"
            value={requete}
            onChange={(e) => changer(e.target.value ? { q: e.target.value } : {}, { replace: true })}
            placeholder="Un métier, une école, une ville"
            className="h-12 w-full bg-transparent text-base outline-none placeholder:text-doux"
          />
        </label>
      </div>

      {vide && (
        <div className="px-5 py-3"><Bientot>Rien pour « {requete} » pour le moment. Essaie un mot plus court.</Bientot></div>
      )}
      {resultats && resultats.domaines.length > 0 && (
        <Section titre="Domaines">
          <Pile>{resultats.domaines.map((d) => <LigneFiche key={d.id} vers={`/domaines/${d.id}`} titre={d.nom} sous={d.resume} domaine={d} />)}</Pile>
        </Section>
      )}
      {resultats && resultats.metiers.length > 0 && (
        <Section titre="Métiers"><Pile>{resultats.metiers.map((m) => <LigneMetier key={m.id} metier={m} />)}</Pile></Section>
      )}
      {resultats && resultats.ecoles.length > 0 && (
        <Section titre="Écoles"><Pile>{resultats.ecoles.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile></Section>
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
          <Section titre="Autres entrées">
            <Pile>
              <LigneFiche vers="/metiers" titre="Tous les métiers" sous={`${catalogue.metiers.length} fiches`} />
              <LigneFiche vers="/metiers?moins-connus" titre="Métiers moins connus" sous="Pour élargir tes idées" />
              <LigneFiche vers="/comparateur" titre="Comparer les écoles" sous="Un tableau à filtrer et à trier" />
              <LigneFiche vers="/ecoles" titre="Toutes les écoles" sous={`${catalogue.ecoles.length} fiches`} />
            </Pile>
          </Section>
        </>
      )}
    </>
  );
}
