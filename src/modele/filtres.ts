import type { Suivi } from '../suivi/suivi.ts';
import { catalogue, concoursDeLEcole, specialitesDeLEcole, villes } from './catalogue.ts';
import type { Ecole } from './schemas.ts';

/** Les filtres vivent dans l'adresse de la page : le bouton retour les conserve. */
export const CLES = ['voie', 'type', 'specialite', 'niveau', 'domaine', 'lieu', 'secteur', 'concours', 'liste'] as const;

/** null quand l'information n'est pas encore connue. */
export function avecConcours(ecole: Ecole) {
  if (concoursDeLEcole(ecole.id).length > 0) return true;
  const mode = ecole.acces.mode.valeur;
  return mode === null ? null : mode === 'concours';
}

export function filtrer(p: URLSearchParams, suivi: Suivi) {
  const voie = p.get('voie');
  const types = p.getAll('type');
  const specialite = p.get('specialite');
  const niveau = p.get('niveau');
  const domaine = p.get('domaine');
  const lieu = p.get('lieu');
  const secteur = p.get('secteur');
  const concours = p.get('concours');
  return catalogue.ecoles.filter((e) => {
    const ville = villes.get(e.ville);
    return (
      (!voie || e.voie === voie || e.voie_secondaire === voie) &&
      (types.length === 0 || types.includes(e.type)) &&
      (!specialite || specialitesDeLEcole(e).has(specialite)) &&
      (!niveau || Boolean(e.acces.niveaux.valeur?.some((n) => n === niveau))) &&
      (!domaine || e.domaines.includes(domaine)) &&
      (!lieu || lieu === `ville:${e.ville}` || lieu === `region:${ville?.region}`) &&
      (!secteur || e.secteur === secteur) &&
      (!concours || avecConcours(e) === (concours === 'avec')) &&
      (!p.has('liste') || Boolean(suivi.ecoles[e.id]))
    );
  });
}
