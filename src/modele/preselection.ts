import type { SeuilsConcours } from './schemas.ts';

type Calcul = SeuilsConcours['calcul'];
export type Notes = { regional: number | null; national: number | null };

const arrondi = (n: number) => Math.round(n * 100) / 100;

/** Note de présélection, ou null s'il manque une note. */
export function notePreselection({ regional, national }: Notes, calcul: Calcul = 'national-regional') {
  if (calcul === 'moyenne-bac' || national === null) return null;
  if (calcul === 'national') return national;
  return regional === null ? null : arrondi(0.75 * national + 0.25 * regional);
}

/** Position par rapport au dernier seuil connu. */
export function position(note: number, seuil: number) {
  const ecart = arrondi(note - seuil);
  return Math.abs(ecart) < 0.5 ? 'proche' : ecart > 0 ? 'dessus' : 'dessous';
}

/** Note à obtenir à l'examen national pour atteindre un seuil, arrondie au centième supérieur. Peut dépasser 20. */
export function nationalNecessaire(seuil: number, regional: number | null, calcul: Calcul) {
  if (calcul === 'moyenne-bac') return null;
  if (calcul === 'national') return seuil;
  if (regional === null) return null;
  return Math.max(0, Math.ceil(arrondi(((seuil - 0.25 * regional) / 0.75) * 100)) / 100);
}
