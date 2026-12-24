import { catalogue } from './catalogue.ts';
import type { Domaine } from './schemas.ts';

export type Piste = { domaine: Domaine; raisons: string[]; reserves: string[] };

/**
 * Domaines suggérés par les réponses, par ordre alphabétique et sans score affiché.
 * Le nombre de raisons est rapporté au nombre de réponses qui citent le domaine,
 * pour ne pas favoriser ceux que le questionnaire cite plus souvent.
 */
export function pistes(reponses: string[]): { proches: Piste[]; autres: Piste[] } {
  const { questions } = catalogue.questionnaire;
  const options = (sens: string) => questions.filter((q) => q.sens === sens).flatMap((q) => q.options);
  const raisons = (sens: string, domaine: string) =>
    options(sens).filter((o) => reponses.includes(o.id) && o.domaines.includes(domaine)).map((o) => o.raison);

  const toutes = catalogue.domaines.map((domaine) => {
    const r = raisons('attire', domaine.id);
    const total = options('attire').filter((o) => o.domaines.includes(domaine.id)).length;
    return { domaine, raisons: r, reserves: raisons('rebute', domaine.id), part: r.length / total };
  });
  const seuil = Math.max(...toutes.map((p) => p.part)) * 0.6;
  const proche = (p: (typeof toutes)[number]) => p.part > 0 && p.part >= seuil;
  return { proches: toutes.filter(proche), autres: toutes.filter((p) => !proche(p)) };
}
