import { ar, noms, type Cle } from './ar.ts';

export type Langue = 'fr' | 'ar';
const CLE = 'mon-orientation-langue';

function lire(): Langue {
  try {
    return localStorage.getItem(CLE) === 'ar' ? 'ar' : 'fr';
  } catch {
    return 'fr';
  }
}

/** Fixée au démarrage : changer de langue recharge l'application. */
export const langue = lire();
export const enArabe = langue === 'ar';

export function changerLangue(l: Langue) {
  try {
    localStorage.setItem(CLE, l);
  } catch {
    // Stockage indisponible : l'application signale déjà ce problème.
  }
  window.location.reload();
}

export function preparerPage() {
  document.documentElement.lang = langue;
  document.documentElement.dir = enArabe ? 'rtl' : 'ltr';
  document.title = t('Mon Orientation');
}

/** Le texte français sert de clé. Un texte sans traduction dans ar.ts bloque la construction. */
export function t(cle: Cle, valeurs: Record<string, string | number> = {}) {
  return (enArabe ? ar[cle] : cle).replace(/\{(\w+)\}/g, (_, nom: string) => String(valeurs[nom] ?? ''));
}

const regles = new Intl.PluralRules(langue);

/** « 3 écoles », « 5 ans » : l'arabe a jusqu'à six formes selon le nombre. */
export function compter(n: number, nom: keyof typeof noms) {
  const formes: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string } = noms[nom][langue];
  return (formes[regles.select(n)] ?? formes.other).replace('{n}', String(n));
}

export const annees = (min: number, max = min) => (min === max ? compter(min, 'an') : t('De {min} à {max}', { min, max: compter(max, 'an') }));

export const virgule = enArabe ? '، ' : ', ';
export const enumerer = (liste: string[]) => new Intl.ListFormat(langue, { type: 'conjunction' }).format(liste);
export const comparer = (a: string, b: string) => a.localeCompare(b, langue);
export const majuscule = (texte: string) => texte.charAt(0).toUpperCase() + texte.slice(1);

/** « 14 » ou « 14,50 ». */
export const enNote = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ','));

export const enDate = (jour: string) =>
  // ar-MA donne les noms de mois en usage au Maroc (غشت, شتنبر), avec les chiffres 0 à 9.
  new Date(`${jour}T12:00:00`).toLocaleDateString(enArabe ? 'ar-MA-u-nu-latn' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
