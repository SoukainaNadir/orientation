import { enArabe } from '../langue/langue.ts';
import type { Catalogue, Concours, Ecole } from './schemas.ts';

// Seule la langue choisie est chargée ; les deux sont gardées hors ligne.
const { default: brut } = enArabe ? await import('../genere/catalogue.ar.json') : await import('../genere/catalogue.json');

// Déjà validé par scripts/construire-catalogue.ts.
export const catalogue = brut as unknown as Catalogue;

const parId = <T extends { id: string }>(liste: T[]) => new Map(liste.map((f) => [f.id, f]));

export const domaines = parId(catalogue.domaines);
export const metiers = parId(catalogue.metiers);
export const ecoles = parId(catalogue.ecoles);
export const concours = parId(catalogue.concours);
export const types = parId(catalogue.types);
export const villes = parId(catalogue.villes);

export const trouver = <T>(table: Map<string, T>, ids: string[]) => ids.flatMap((id) => table.get(id) ?? []);

export const metiersDuDomaine = (id: string) => catalogue.metiers.filter((m) => m.domaines.includes(id));
export const ecolesDuDomaine = (id: string) => catalogue.ecoles.filter((e) => e.domaines.includes(id));
export const ecolesDuMetier = (id: string) =>
  catalogue.ecoles.filter((e) => e.formations.some((f) => f.metiers.includes(id)));
export const concoursDeLEcole = (id: string) => catalogue.concours.filter((c) => c.ecoles.includes(id));
export const metiersDeLEcole = (e: Ecole) => trouver(metiers, [...new Set(e.formations.flatMap((f) => f.metiers))]);

const normaliser = (texte: string) =>
  texte
    .normalize('NFD')
    // Accents français, voyelles brèves et hamzas arabes.
    .replace(/\p{M}/gu, '')
    .replaceAll('ة', 'ه')
    .replaceAll('ى', 'ي')
    .toLowerCase();

export function rechercher(requete: string) {
  const mots = normaliser(requete).split(/\s+/).filter(Boolean);
  const correspond = (...champs: (string | null | undefined)[]) => {
    const texte = normaliser(champs.filter(Boolean).join(' '));
    return mots.every((m) => texte.includes(m));
  };
  return {
    domaines: catalogue.domaines.filter((d) => correspond(d.nom, d.nom_fr, d.resume)),
    metiers: catalogue.metiers.filter((m) => correspond(m.nom, m.nom_fr, m.resume)),
    ecoles: catalogue.ecoles.filter((e) => {
      const type = types.get(e.type);
      return correspond(e.nom, e.nom_fr, e.sigle, villes.get(e.ville)?.nom, type?.nom, type?.nom_complet);
    }),
  };
}

/** Date du jour au format AAAA-MM-JJ, dans le fuseau du téléphone. */
export function aujourdhui(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export type Echeance = { concours: Concours; type: Concours['sessions'][number]['etapes'][number]['type']; date: string; limite: boolean };

export function prochainesEcheances(jour = aujourdhui()): Echeance[] {
  return catalogue.concours
    .flatMap((c) =>
      c.sessions.flatMap((s) =>
        s.etapes.flatMap((e): Echeance[] => {
          const debut = e.debut.valeur;
          const fin = e.fin.valeur;
          if (debut && debut >= jour) return [{ concours: c, type: e.type, date: debut, limite: false }];
          if (fin && fin >= jour) return [{ concours: c, type: e.type, date: fin, limite: true }];
          return [];
        }),
      ),
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** Une fiche par semaine, en passant d'un domaine à l'autre. */
export function ficheDeLaSemaine(d = new Date()) {
  const fiches = catalogue.domaines.flatMap((dom) => [
    ...catalogue.metiers.filter((m) => m.domaines[0] === dom.id).map((m) => ({ genre: 'metier' as const, fiche: m })),
    ...catalogue.ecoles.filter((e) => e.domaines[0] === dom.id).map((e) => ({ genre: 'ecole' as const, fiche: e })),
  ]);
  const rang = (f: (typeof fiches)[number]) =>
    fiches.filter((g) => g.fiche.domaines[0] === f.fiche.domaines[0]).indexOf(f);
  const ordre = [...fiches].sort((a, b) => rang(a) - rang(b));
  // Le 5 janvier 1970 est un lundi : la fiche change donc le lundi.
  const lundi = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 - 4) / 7);
  return ordre[lundi % ordre.length];
}
