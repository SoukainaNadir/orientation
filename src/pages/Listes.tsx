import { ChevronDown } from 'lucide-react';
import { useSearchParams } from 'react-router';
import { Haut, LigneEcole, LigneMetier, LigneReseau, Pile, Section, Sources, Texte, Titre } from '../composants/base.tsx';
import { comparer, compter, t, virgule } from '../langue/langue.ts';
import { catalogue, nomCourt, parVoie, types } from '../modele/catalogue.ts';
import type { Ecole, Reseau as FicheReseau } from '../modele/schemas.ts';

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
  const [p, changer] = useSearchParams();
  const choisie = p.get('voie');
  return (
    <>
      <Haut />
      <Titre sous={t("Trois façons d'arriver dans une école. Dans chacune, les écoles sont par ordre alphabétique.")}>{t('Toutes les écoles')}</Titre>
      <div role="group" aria-label={t('Voie')} className="flex flex-wrap gap-2 px-5 pb-2">
        {[{ id: null, nom: t('Toutes') }, ...catalogue.voies.voies].map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={choisie === v.id}
            onClick={() => changer(v.id ? { voie: v.id } : {}, { replace: true })}
            className="min-h-11 rounded-full border-2 border-transparent bg-white px-4 font-medium aria-pressed:border-majorelle aria-pressed:text-majorelle"
          >
            {v.nom}
          </button>
        ))}
      </div>
      {parVoie(catalogue.ecoles)
        .filter((g) => !choisie || g.voie.id === choisie)
        .map(({ voie, ecoles }) => (
          <Section key={voie.id} titre={voie.nom}>
            <p>{voie.critere}</p>
            <div className="mt-3 rounded-2xl bg-white p-4">
              <h3 className="font-semibold">{t('Ce que ça demande')}</h3>
              <p className="mt-1">{voie.demande}</p>
              <h3 className="mt-4 font-semibold">{t('Ce que ça ouvre')}</h3>
              <ul className="mt-1 grid gap-2.5">{voie.ouvre.map((o) => <li key={o.valeur}><Texte info={o} /></li>)}</ul>
            </div>
            <div className="mt-4"><Pile>{enLignes(ecoles).map((l) => ('ecoles' in l ? <Reseau key={l.reseau.id} {...l} /> : <LigneEcole key={l.id} ecole={l} />))}</Pile></div>
          </Section>
        ))}
      <Sources fiche={catalogue.voies} />
    </>
  );
}

type Groupe = { reseau: FicheReseau; ecoles: Ecole[] };

/** Les écoles d'un réseau tiennent sur une ligne à ouvrir, à la place alphabétique du réseau. */
function enLignes(ecoles: Ecole[]): (Ecole | Groupe)[] {
  const groupes = catalogue.reseaux.flatMap((reseau) => {
    const siennes = ecoles.filter((e) => e.reseau === reseau.id);
    return siennes.length ? [{ reseau, ecoles: siennes }] : [];
  });
  const nom = (l: Ecole | Groupe) => nomCourt('ecoles' in l ? l.reseau : l);
  return [...groupes, ...ecoles.filter((e) => !e.reseau)].sort((a, b) => comparer(nom(a), nom(b)));
}

function Reseau({ reseau, ecoles }: Groupe) {
  return (
    <details className="group rounded-2xl bg-white">
      <summary className="flex min-h-18 list-none items-center gap-3 p-3 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{nomCourt(reseau)}</span>
          <span className="block text-sm text-doux">{types.get(reseau.type)?.nom_complet}{virgule}{compter(ecoles.length, 'ecole')}</span>
        </span>
        <ChevronDown aria-hidden className="size-5 shrink-0 text-doux transition-transform group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className="border-t border-trait p-2">
        <Pile><LigneReseau reseau={reseau} />{ecoles.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile>
      </div>
    </details>
  );
}
