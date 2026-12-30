import { comparer, enArabe } from '../langue/langue.ts';
import { LISTES, VOIES, type Catalogue, type Concours, type Ecole, type Filiere, type Serie, type SeuilsConcours } from './schemas.ts';

// Seule la langue choisie est chargée ; les deux sont gardées hors ligne.
const { default: brut } = enArabe ? await import('../genere/catalogue.ar.json') : await import('../genere/catalogue.json');

// Déjà validé par scripts/construire-catalogue.ts.
export const catalogue = brut as unknown as Catalogue;

const parId = <T extends { id: string }>(liste: T[]) => new Map(liste.map((f) => [f.id, f]));

export const domaines = parId(catalogue.domaines);
export const metiers = parId(catalogue.metiers);
export const ecoles = parId(catalogue.ecoles);
export const reseaux = parId(catalogue.reseaux);
export const specialites = parId(catalogue.specialites);
export const concours = parId(catalogue.concours);
export const types = parId(catalogue.types);
export const villes = parId(catalogue.villes);
export const voies = parId(catalogue.voies.voies);

export const trouver = <T>(table: Map<string, T>, ids: string[]) => ids.flatMap((id) => table.get(id) ?? []);

/** Nom court d'une école, tel qu'il s'affiche dans les listes. */
export const nomCourt = (e: { sigle: string | null; nom: string }) => e.sigle ?? e.nom;

/** Écoles rangées par voie, dans l'ordre du parcours, puis par ordre alphabétique. Une école à deux voies figure dans les deux. */
export const parVoie = (liste: Ecole[]) =>
  VOIES.map((id) => ({
    voie: voies.get(id)!,
    ecoles: liste.filter((e) => e.voie === id || e.voie_secondaire === id).sort((a, b) => comparer(nomCourt(a), nomCourt(b))),
  })).filter((g) => g.ecoles.length > 0);

type Cible = { id: string; reseau?: string };
const vise = (l: { reseaux?: string[]; ecoles?: string[] }, c: Cible) =>
  Boolean(l.ecoles?.includes(c.id) || l.reseaux?.includes(c.id) || (c.reseau && l.reseaux?.includes(c.reseau)));

/** Historique des seuils d'une école ou d'un réseau. */
export const seuilsDe = (c: Cible) => catalogue.seuils.concours.find((s) => vise(s, c));
/** L'école sélectionne sur les notes, sans publier de seuil. */
export const sansSeuil = (c: Cible) => vise(catalogue.seuils.sans_seuil, c);
/** L'école ou le réseau prépare la licence d'éducation. */
export const licenceEducation = (c: Cible) => vise(catalogue.seuils.licence_education, c);
/** Seuils d'une série, ou seuils communs à tous les bacs. Vide si la série n'est pas suivie pour ce concours. */
export const seuilsDeLaSerie = (s: SeuilsConcours, serie: Serie) => ('toutes' in s.series ? s.series.toutes : (s.series[serie] ?? []));

/** Le réseau ou l'école dont l'historique vaut pour tout le concours. Aucun si chaque école a son propre seuil. */
export const cibleSeuils = (c: Concours) => {
  const cibles = [...trouver(reseaux, c.reseaux ?? []), ...trouver(ecoles, c.ecoles)];
  const trouves = new Set(cibles.map(seuilsDe));
  return trouves.size === 1 && !trouves.has(undefined) ? cibles[0] : undefined;
};

export const metiersDuDomaine = (id: string) => catalogue.metiers.filter((m) => m.domaines.includes(id));
export const ecolesDuDomaine = (id: string) => catalogue.ecoles.filter((e) => e.domaines.includes(id));
export const ecolesDuMetier = (id: string) =>
  catalogue.ecoles.filter((e) => e.formations.some((f) => f.metiers.includes(id)));
/** Par ordre alphabétique : l'ordre des écoles ne dit rien d'elles. */
export const ecolesDuReseau = (id: string) =>
  catalogue.ecoles.filter((e) => e.reseau === id).sort((a, b) => comparer(nomCourt(a), nomCourt(b)));
export const ecolesDuConcours = (c: Concours) =>
  catalogue.ecoles.filter((e) => c.ecoles.includes(e.id) || Boolean(e.reseau && c.reseaux?.includes(e.reseau)));
export const concoursDeLEcole = (id: string) => catalogue.concours.filter((c) => ecolesDuConcours(c).some((e) => e.id === id));
/** Listes de filières remplies, dans l'ordre des études. */
export const filieresDeLEcole = (e: Ecole) => LISTES.flatMap((liste) => (e[liste] ? [{ liste, filieres: e[liste] as Filiere[] }] : []));
export const specialitesDeLEcole = (e: Ecole) => new Set(filieresDeLEcole(e).flatMap((l) => l.filieres.flatMap((f) => f.specialites)));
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
    reseaux: catalogue.reseaux.filter((r) => correspond(r.nom, r.nom_fr, r.sigle, types.get(r.type)?.nom_complet)),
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
