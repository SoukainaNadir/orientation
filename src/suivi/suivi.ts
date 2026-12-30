import { useSyncExternalStore } from 'react';
import { z } from 'zod';
import { SERIES } from '../modele/schemas.ts';

export const STATUTS = ['À explorer', 'Intéressée', 'Candidature envoyée', 'Admise', 'Refusée'] as const;
export type Statut = (typeof STATUTS)[number];

const schema = z.object({
  version: z.literal(1),
  ecoles: z.record(z.string(), z.object({ statut: z.enum(STATUTS), note: z.string(), ajoute_le: z.string() })),
  coches: z.array(z.string()),
  // Absent des sauvegardes faites avant l'arrivée du questionnaire.
  reponses: z.array(z.string()).default([]),
  // Notes du calculateur. Absentes des sauvegardes plus anciennes.
  notes: z
    .object({
      serie: z.enum(SERIES),
      regional: z.number().min(0).max(20).nullable(),
      national: z.number().min(0).max(20).nullable(),
    })
    .default({ serie: 'pc', regional: null, national: null }),
});
export type Suivi = z.infer<typeof schema>;

const CLE = 'mon-orientation';
const vide: Suivi = { version: 1, ecoles: {}, coches: [], reponses: [], notes: { serie: 'pc', regional: null, national: null } };

function charger(): Suivi {
  try {
    const texte = localStorage.getItem(CLE);
    if (!texte) return vide;
    const lu = schema.safeParse(JSON.parse(texte));
    if (lu.success) return lu.data;
    // Données illisibles : on en garde une copie plutôt que de les écraser.
    localStorage.setItem(`${CLE}-illisible`, texte);
  } catch {
    // Stockage indisponible (navigation privée) ou JSON abîmé.
  }
  return vide;
}

let etat = charger();
let erreurSauvegarde = false;
const abonnes = new Set<() => void>();
const prevenir = () => abonnes.forEach((f) => f());
const abonner = (f: () => void) => {
  abonnes.add(f);
  return () => void abonnes.delete(f);
};

window.addEventListener('storage', (e) => {
  if (e.key !== CLE) return;
  etat = charger();
  prevenir();
});

function enregistrer(suivant: Suivi) {
  etat = suivant;
  try {
    localStorage.setItem(CLE, JSON.stringify(suivant));
    erreurSauvegarde = false;
  } catch {
    erreurSauvegarde = true;
  }
  prevenir();
}

export const useSuivi = () => useSyncExternalStore(abonner, () => etat);
export const useErreurSauvegarde = () => useSyncExternalStore(abonner, () => erreurSauvegarde);

export function ajouterEcole(id: string) {
  if (etat.ecoles[id]) return;
  enregistrer({
    ...etat,
    ecoles: { ...etat.ecoles, [id]: { statut: 'À explorer', note: '', ajoute_le: new Date().toISOString() } },
  });
  // Demande au navigateur de ne pas effacer ces données s'il manque de place.
  void navigator.storage?.persist?.().catch(() => {});
}

export function retirerEcole(id: string) {
  const { [id]: _retiree, ...ecoles } = etat.ecoles;
  enregistrer({ ...etat, ecoles });
}

export function modifierEcole(id: string, changement: { statut?: Statut; note?: string }) {
  const actuelle = etat.ecoles[id];
  if (actuelle) enregistrer({ ...etat, ecoles: { ...etat.ecoles, [id]: { ...actuelle, ...changement } } });
}

export function basculerCoche(id: string) {
  const coches = etat.coches.includes(id) ? etat.coches.filter((c) => c !== id) : [...etat.coches, id];
  enregistrer({ ...etat, coches });
}

export function basculerReponse(id: string) {
  const reponses = etat.reponses.includes(id) ? etat.reponses.filter((r) => r !== id) : [...etat.reponses, id];
  enregistrer({ ...etat, reponses });
}

export const effacerReponses = () => enregistrer({ ...etat, reponses: [] });

export const modifierNotes = (changement: Partial<Suivi['notes']>) => enregistrer({ ...etat, notes: { ...etat.notes, ...changement } });
export const effacerNotes = () => enregistrer({ ...etat, notes: vide.notes });

export const exporter = () => JSON.stringify(etat, null, 2);

/** Renvoie false si le fichier n'est pas une sauvegarde valide ; rien n'est alors modifié. */
export function importer(texte: string) {
  try {
    const lu = schema.safeParse(JSON.parse(texte));
    if (!lu.success) return false;
    enregistrer(lu.data);
    return true;
  } catch {
    return false;
  }
}
