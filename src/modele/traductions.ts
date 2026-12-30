// Textes à traduire de chaque type de fiche. Les nombres, dates et sources viennent toujours de la fiche française.
import { z } from 'zod';
import { LISTES } from './schemas.ts';

type Champs = { [cle: string]: Modele };
type Modele = 'texte' | { liste: Modele } | { parId: Champs } | { champs: Champs };

const T = 'texte';
const info = (valeur: Modele): Modele => ({ champs: { valeur, note: T } });
const noteSeule: Modele = { champs: { note: T } };
const commun: Champs = { nom: T, en_gros: T, image: { champs: { alt: T } } };

const ecole: Champs = {
  ...commun,
  presentation: T,
  pour_qui: T,
  acces: { champs: { niveaux: noteSeule, mode: noteSeule, bac_sciences_physiques: noteSeule, conditions: info(T), seuil: info(T), age: info(T) } },
  formations: { liste: { champs: { nom: T, diplome: info(T), duree_annees: noteSeule, debouches: T } } },
  frais: info(T),
};
const propresAUneEcole: Champs = { adresse: info(T), telephone: noteSeule };
const filieres: Champs = Object.fromEntries(LISTES.map((l) => [l, { liste: { champs: { nom: T, note: T } } }]));

export const modeles = {
  domaines: { champs: { ...commun, resume: T, etudes: info(T), matieres_utiles: info({ liste: T }), debouches: info(T), idee_recue: info(T) } },
  metiers: {
    champs: {
      ...commun,
      resume: T,
      annees_etudes: noteSeule,
      journee_type: { liste: { champs: { moment: T, texte: T } } },
      a_aimer: { liste: T },
      quotidien: info({ liste: T }),
      qualites: info({ liste: T }),
      debouches: info(T),
      bon_a_savoir: info(T),
      etudes: info(T),
    },
  },
  ecoles: { champs: { ...ecole, ...propresAUneEcole, ...filieres } },
  reseaux: { champs: ecole },
  concours: { champs: { ...commun, epreuves: info({ liste: T }), modalites: info(T) } },
  types: { parId: { nom: T, nom_complet: T } },
  specialites: { parId: { nom: T } },
  villes: { parId: { nom: T, region: T } },
  voies: { champs: { voies: { parId: { nom: T, critere: T, demande: T, ouvre: { liste: info(T) } } } } },
  seuils: { champs: { concours: { parId: { nom: T, remarque: T } }, licence_education: { champs: { filieres: { parId: { nom: T } } } } } },
  checklist: { champs: { groupes: { parId: { titre: T, note: T, elements: { parId: { texte: T } } } } } },
  questionnaire: { champs: { questions: { parId: { texte: T, options: { parId: { texte: T, raison: T } } } } } },
  glossaire: { champs: { termes: { parId: { terme: T, definition: T } } } },
  apresBac: {
    champs: {
      intro: T,
      voies: { parId: { titre: T, en_gros: T, acces: info(T), duree: info(T), ensuite: info(T) } },
      diplomes: { parId: { nom: T, annees: noteSeule } },
      etapes: { parId: { titre: T, texte: info(T) } },
    },
  },
} satisfies Record<string, Modele>;

/** Tous les champs sont facultatifs : un texte absent reste affiché en français. */
export function schemaTraduction(m: Modele): z.ZodType {
  if (m === 'texte') return z.string().min(1);
  if ('liste' in m) return z.array(schemaTraduction(m.liste));
  const objet = (champs: Champs) => z.strictObject(Object.fromEntries(Object.entries(champs).map(([c, v]) => [c, schemaTraduction(v).optional()])));
  return 'parId' in m ? z.record(z.string(), objet(m.parId)) : objet(m.champs);
}

export type Bilan = { traduits: number; manquants: number; avertir: (message: string) => void };

/** Un texte arabe qui commence par un sigle latin (« ENSA ») doit quand même s'afficher de droite à gauche. */
export const orienter = (texte: string) => (/^[^\p{L}]*\p{Script=Latin}/u.test(texte) ? `\u200f${texte}` : texte);

/** Pose les textes arabes sur la fiche française, sans jamais ajouter une information absente du français. */
export function fusionner(m: Modele, fr: unknown, ar: unknown, chemin: string, bilan: Bilan): unknown {
  if (fr === null || fr === undefined) {
    if (ar !== undefined) bilan.avertir(`${chemin} : traduit, mais vide en français`);
    return fr;
  }
  if (m === 'texte') {
    if (ar === undefined) {
      bilan.manquants++;
      return fr;
    }
    bilan.traduits++;
    return orienter(ar as string);
  }
  if ('liste' in m) {
    const [f, a] = [fr as unknown[], ar as unknown[] | undefined];
    if (a && a.length !== f.length) bilan.avertir(`${chemin} : ${a.length} éléments en arabe, ${f.length} en français`);
    const liste = a?.length === f.length ? a : undefined;
    return f.map((x, i) => fusionner(m.liste, x, liste?.[i], `${chemin}.${i}`, bilan));
  }
  if ('parId' in m) {
    const [f, a] = [fr as { id: string }[], (ar ?? {}) as Record<string, unknown>];
    for (const id of Object.keys(a)) if (!f.some((x) => x.id === id)) bilan.avertir(`${chemin}.${id} : inconnu en français`);
    return f.map((x) => fusionner({ champs: m.parId }, x, a[x.id], `${chemin}.${x.id}`, bilan));
  }
  const [f, a] = [fr as Record<string, unknown>, (ar ?? {}) as Record<string, unknown>];
  const suite = Object.entries(m.champs).filter(([c]) => c in f || c in a);
  return { ...f, ...Object.fromEntries(suite.map(([c, v]) => [c, fusionner(v, f[c], a[c], `${chemin}.${c}`, bilan)])) };
}
