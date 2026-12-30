import { z } from 'zod';
import { estAmci, natureDe } from './sources.ts';

const identifiant = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'identifiant en minuscules, chiffres et tirets');
const jour = z.iso.date();
const adresse = z.url({ protocol: /^https?$/ });
/** Les informations viennent uniquement de sites marocains (.ma, dont .ac.ma et .gov.ma). */
const adresseMarocaine = z.url({ protocol: /^https?$/, hostname: /\.ma$/, error: 'une source doit être un site marocain (.ma)' });

/** `consulte_le` vaut null quand la page n'a pas encore pu être ouverte. */
export const source = z
  .strictObject({
    id: identifiant,
    titre: z.string().min(1),
    url: adresse.refine(natureDe, 'site inconnu : une source est en .ac.ma, en .gov.ma ou figure dans src/modele/sources.ts'),
    officielle: z.boolean(),
    consulte_le: jour.nullable(),
  })
  .refine(
    (s) => s.officielle === (natureDe(s.url) === 'officielle'),
    '`officielle` vaut false pour OpenStreetMap, Wikidata, Google Maps, les sources secondaires et les universités privées, true pour les autres',
  );

/** Donnée sensible : `valeur: null` s'affiche « à vérifier ». */
const info = <T extends z.ZodType>(valeur: T) =>
  z
    .strictObject({
      valeur: valeur.nullable(),
      annee: z.string().nullable(),
      sources: z.array(identifiant),
      note: z.string().optional(),
    })
    .refine((i) => {
      const { valeur: v, sources } = i as unknown as { valeur: unknown; sources: string[] };
      return v === null || sources.length > 0;
    }, 'une valeur doit citer au moins une source');

const image = z.strictObject({
  fichier: z.string(),
  alt: z.string().min(1),
  auteur: z.string().min(1),
  licence: z.string().min(1),
  url_source: adresse,
});

const verification = {
  sources: z.array(source).min(1),
  statut_verification: z.enum(['à vérifier', 'vérifié']),
  verifie_le: jour.nullable(),
};

const commun = {
  id: identifiant,
  nom: z.string().min(1),
  /** « En gros, c'est quoi ? » : 2 ou 3 phrases courtes. Absent tant que la fiche n'est pas réécrite. */
  en_gros: z.string().min(1).max(450).optional(),
  image: image.nullable(),
  ...verification,
};

/** Moments d'entrée dans une école. */
export const NIVEAUX = ['après le bac', 'après bac+2', 'après bac+3'] as const;

/** Les trois façons d'arriver dans une école, dans l'ordre du parcours. Les textes sont dans data/voies.json. */
export const VOIES = ['prepa-grandes-ecoles', 'concours-apres-bac', 'universite'] as const;

/** Listes de filières d'une école, dans l'ordre des études. */
export const LISTES = ['troncs_communs', 'dut', 'filieres', 'licences', 'bachelors', 'cycles_ingenieur'] as const;

const annees = z.strictObject({ min: z.number().positive(), max: z.number().positive() }).refine((a) => a.min <= a.max, 'min dépasse max');

const POSITION_SEULEMENT = 'OpenStreetMap, Wikidata et Google Maps ne servent que pour la position des écoles';

type Verifiable = {
  sources: z.infer<typeof source>[];
  statut_verification: string;
  verifie_le: string | null;
};

/** Règles communes : sources connues et adaptées à la donnée, statut cohérent. */
function controler<T extends z.ZodType<Verifiable>>(schema: T) {
  return schema.superRefine((fiche, ctx) => {
    const erreur = (message: string) => ctx.addIssue({ code: 'custom', message });
    const verifiee = fiche.statut_verification === 'vérifié';
    if (verifiee !== (fiche.verifie_le !== null)) erreur('« vérifié » et `verifie_le` vont ensemble');

    const parId = new Map(fiche.sources.map((s) => [s.id, s]));
    if (parId.size !== fiche.sources.length) erreur('deux sources portent le même identifiant');

    const parcourir = (noeud: unknown, acces = false) => {
      if (!noeud || typeof noeud !== 'object') return;
      if ('specialites' in noeud) {
        const { nom, sources } = noeud as unknown as { nom: string; sources: string[] };
        const citees = sources.map((id) => parId.get(id));
        sources.forEach((id, i) => citees[i] || erreur(`source inconnue : ${id}`));
        if (citees.some((s) => s && natureDe(s.url) === 'position')) erreur(POSITION_SEULEMENT);
        if (!citees.some((s) => s?.consulte_le)) erreur(`« ${nom} » ne repose sur aucune source consultée`);
        if (verifiee && !citees.some((s) => s?.officielle)) erreur(`« ${nom} » ne vient que d'une source secondaire : la fiche reste « à vérifier »`);
        return;
      }
      if ('valeur' in noeud) {
        const { valeur, sources } = noeud as { valeur: unknown; sources: string[] };
        const citees = sources.map((id) => parId.get(id));
        sources.forEach((id, i) => citees[i] || erreur(`source inconnue : ${id}`));
        const position = valeur !== null && typeof valeur === 'object' && 'lat' in valeur;
        if (!position && citees.some((s) => s && natureDe(s.url) === 'position')) erreur(POSITION_SEULEMENT);
        if (acces && citees.some((s) => s && estAmci(s.url))) erreur("le répertoire de l'AMCI vise les candidats étrangers : pas pour les conditions d'accès");
        if (verifiee && valeur !== null && !position && !citees.some((s) => s?.officielle))
          erreur(`« ${typeof valeur === 'object' ? JSON.stringify(valeur) : String(valeur)} » ne vient que d'une source secondaire : la fiche reste « à vérifier »`);
        if (valeur !== null && !citees.some((s) => s?.consulte_le))
          erreur(`« ${typeof valeur === 'object' ? JSON.stringify(valeur) : String(valeur)} » ne repose sur aucune source consultée`);
        return;
      }
      for (const [cle, v] of Object.entries(noeud)) parcourir(v, acces || cle === 'acces' || cle === 'epreuves' || cle === 'modalites');
    };
    parcourir(fiche);
  });
}

export const domaine = controler(
  z.strictObject({
    ...commun,
    icone: z.string(),
    couleur: z.string().regex(/^#[0-9a-f]{6}$/),
    resume: z.string(),
    etudes: info(z.string()),
    matieres_utiles: info(z.array(z.string()).min(1)),
    debouches: info(z.string()),
    idee_recue: info(z.string()),
  }),
);

export const metier = controler(
  z.strictObject({
    ...commun,
    domaines: z.array(identifiant).min(1),
    moins_connu: z.boolean(),
    resume: z.string(),
    /** Nombre d'années après le bac. */
    annees_etudes: info(annees).optional(),
    // Ces deux rubriques sont des exemples rédigés, sans source : l'application l'indique toujours.
    journee_type: z.array(z.strictObject({ moment: z.string().min(1), texte: z.string().min(1) })).min(3).optional(),
    a_aimer: z.array(z.string().min(1)).min(2).optional(),
    quotidien: info(z.array(z.string()).min(1)),
    qualites: info(z.array(z.string()).min(1)),
    debouches: info(z.string()),
    bon_a_savoir: info(z.string()),
    etudes: info(z.string()),
  }),
);

/** Une filière d'une école, rattachée à la liste commune `data/specialites.json`. */
const filiere = z.strictObject({
  nom: z.string().min(1),
  specialites: z.array(identifiant).min(1),
  places: z.number().int().positive().nullable(),
  annee: z.string().nullable(),
  acces: z.enum(NIVEAUX).optional(),
  sources: z.array(identifiant).min(1),
  note: z.string().optional(),
});

const filieres = Object.fromEntries(LISTES.map((l) => [l, z.array(filiere).min(1).optional()])) as Record<
  (typeof LISTES)[number],
  z.ZodOptional<z.ZodArray<typeof filiere>>
>;

const acces = z.strictObject({
  /** À quel moment on peut entrer : le filtre de la carte s'en sert. */
  niveaux: info(z.array(z.enum(NIVEAUX)).min(1)),
  mode: info(z.enum(['concours', 'sélection sur dossier', 'inscription directe'])),
  bac_sciences_physiques: info(z.enum(['oui', 'non', 'sous conditions'])),
  conditions: info(z.string()),
  seuil: info(z.string()),
  /** Limite d'âge. Absente tant que personne ne l'a cherchée : la fiche affiche « à vérifier ». */
  age: info(z.string()).optional(),
});

const formations = z
  .array(
    z.strictObject({
      nom: z.string(),
      diplome: info(z.string()),
      duree_annees: info(z.number().positive()),
      metiers: z.array(identifiant),
      debouches: z.string(),
    }),
  )
  .min(1);

const champsEcole = {
  ...commun,
  sigle: z.string().nullable(),
  type: identifiant,
  /** Selon la façon d'y entrer, jamais selon une opinion sur l'école. */
  voie: z.enum(VOIES),
  voie_secondaire: z.enum(VOIES).optional(),
  /** Réseau dont la fiche reprend les informations communes. */
  reseau: identifiant.optional(),
  secteur: z.enum(['public', 'privé']),
  /** Écoles privées seulement. Absent tant que personne ne l'a cherché : la fiche affiche « à vérifier ». */
  reconnu_etat: info(z.enum(['oui', 'non'])).optional(),
  ville: identifiant,
  domaines: z.array(identifiant).min(1),
  presentation: z.string(),
  pour_qui: z.string(),
  lien_officiel: adresseMarocaine.nullable(),
  adresse: info(z.string()).optional(),
  telephone: info(z.string().regex(/^0[5-8]\d{2}( \d{2}){3}$/, 'téléphone à écrire « 0524 43 47 45 »')).optional(),
  // Bornes larges autour du Maroc : elles repèrent une latitude et une longitude inversées.
  coordonnees: info(z.strictObject({ lat: z.number().min(20).max(36.5), lon: z.number().min(-18).max(-0.5),
      /** Point du centre-ville, faute d'adresse. */
      approximative: z.literal(true).optional(),
    })),
  acces,
  formations,
  ...filieres,
  frais: info(z.string()),
};

/** Fiche complète, telle que l'application la lit. */
export const ecole = controler(z.strictObject(champsEcole)).refine(
  (e) => e.secteur === 'privé' || !e.reconnu_etat,
  '`reconnu_etat` est réservé aux écoles de secteur « privé »',
);

/** Fiche telle qu'elle est écrite : dans un réseau, les champs absents viennent de la fiche du réseau. */
export const ecoleEcrite = controler(
  z.strictObject({
    ...champsEcole,
    voie: champsEcole.voie.optional(),
    domaines: champsEcole.domaines.optional(),
    pour_qui: champsEcole.pour_qui.optional(),
    acces: acces.partial().optional(),
    formations: formations.optional(),
    frais: champsEcole.frais.optional(),
  }),
);

export const reseau = controler(
  z.strictObject({
    ...commun,
    sigle: z.string().nullable(),
    type: identifiant,
    voie: champsEcole.voie,
    domaines: champsEcole.domaines,
    presentation: z.string(),
    pour_qui: z.string(),
    lien_officiel: adresseMarocaine.nullable(),
    acces,
    formations,
    frais: champsEcole.frais,
  }),
);

export const concours = controler(
  z.strictObject({
    ...commun,
    ecoles: z.array(identifiant),
    /** Réseaux dont toutes les écoles recrutent par ce concours. */
    reseaux: z.array(identifiant).optional(),
    lien_officiel: adresseMarocaine.nullable(),
    epreuves: info(z.array(z.string()).min(1)),
    modalites: info(z.string()),
    sessions: z.array(
      z.strictObject({
        annee: z.string(),
        etapes: z.array(
          z.strictObject({
            type: z.enum(['inscription', 'présélection', 'écrit', 'oral', 'résultats']),
            debut: info(jour),
            fin: info(jour),
          }),
        ),
      }),
    ),
  }),
);

export const typeEtablissement = z.strictObject({
  id: identifiant,
  nom: z.string(),
  nom_complet: z.string(),
  couleur: z.string().regex(/^#[0-9a-f]{6}$/),
});

export const specialite = z.strictObject({ id: identifiant, nom: z.string().min(1), domaine: identifiant });

export const ville = z.strictObject({ id: identifiant, nom: z.string(), region: z.string() });

export const voies = controler(
  z.strictObject({
    voies: z.array(
      z.strictObject({
        id: z.enum(VOIES),
        nom: z.string().min(1),
        critere: z.string().min(1),
        demande: z.string().min(1),
        ouvre: z.array(info(z.string())).min(1),
      }),
    ),
    ...verification,
  }),
);

/** Séries du bac suivies. `toutes` : le même seuil pour tous les bacs. */
export const SERIES = ['pc', 'svt', 'sm'] as const;

const note20 = z.number().min(0).max(20);
/** Deux nombres différents quand les sources ne donnent pas le même. */
const seuilsParAnnee = z
  .array(info(z.strictObject({ min: note20, max: note20 }).refine((s) => s.min <= s.max, 'min dépasse max')))
  .min(1)
  .refine((l) => l.every((s, i) => /^\d{4}$/.test(s.annee ?? '') && (i === 0 || s.annee! > l[i - 1]!.annee!)), 'années à écrire « 2026 », dans l\'ordre');

export const seuils = controler(
  z.strictObject({
    /** Première année dont les seuils ne sont pas encore connus. */
    annee_attendue: z.number().int(),
    concours: z.array(
      z.strictObject({
        id: identifiant,
        nom: z.string().min(1),
        reseaux: z.array(identifiant).optional(),
        ecoles: z.array(identifiant).optional(),
        calcul: z.enum(['national-regional', 'national', 'moyenne-bac']),
        series: z.union([
          z.strictObject({ toutes: seuilsParAnnee }),
          z.strictObject({ pc: seuilsParAnnee, svt: seuilsParAnnee.optional(), sm: seuilsParAnnee.optional() }),
        ]),
        remarque: z.string().min(1).optional(),
      }),
    ),
    /** Présélection sur les notes, sans seuil publié. */
    sans_seuil: z.strictObject({ reseaux: z.array(identifiant), ecoles: z.array(identifiant) }),
    /** Note de présélection multipliée par un coefficient selon la série et la filière. */
    licence_education: z.strictObject({
      reseaux: z.array(identifiant),
      ecoles: z.array(identifiant),
      annee: z.string().min(1),
      source: z.string().min(1),
      filieres: z.array(
        z.strictObject({ id: identifiant, nom: z.string().min(1), coefficients: z.strictObject({ pc: z.number(), svt: z.number(), sm: z.number() }) }),
      ),
    }),
    ...verification,
  }),
);

export const checklist = controler(
  z.strictObject({
    groupes: z.array(
      z.strictObject({
        id: identifiant,
        titre: z.string(),
        note: z.string().optional(),
        elements: z.array(z.strictObject({ id: identifiant, texte: z.string(), sources: z.array(identifiant) })),
      }),
    ),
    ...verification,
  }),
);

export const questionnaire = z.strictObject({
  questions: z
    .array(
      z.strictObject({
        id: identifiant,
        texte: z.string().min(1),
        sens: z.enum(['attire', 'rebute']),
        options: z
          .array(
            z.strictObject({
              id: identifiant,
              texte: z.string().min(1),
              /** Complète « Tu as dit… » sur la page des pistes. */
              raison: z.string().min(1),
              domaines: z.array(identifiant).min(1),
            }),
          )
          .min(2),
      }),
    )
    .min(1),
});

export const glossaire = controler(
  z.strictObject({
    termes: z.array(
      z.strictObject({
        id: identifiant,
        terme: z.string().min(1),
        /** Écritures reconnues dans les textes. Un sigle est reconnu en majuscules seulement. */
        formes: z.array(z.string().min(2)).min(1),
        definition: z.string().min(1),
        /** Vide pour un mot courant ; obligatoire dès que la définition donne une règle ou une durée. */
        sources: z.array(identifiant),
      }),
    ),
    ...verification,
  }),
);

export const apresBac = controler(
  z.strictObject({
    intro: z.string().min(1),
    voies: z.array(
      z.strictObject({
        id: identifiant,
        titre: z.string().min(1),
        en_gros: z.string().min(1),
        acces: info(z.string()),
        duree: info(z.string()),
        ensuite: info(z.string()),
        /** Types d'établissements à montrer sur la carte. */
        types: z.array(identifiant),
      }),
    ),
    diplomes: z.array(z.strictObject({ id: identifiant, nom: z.string().min(1), annees: info(annees) })),
    etapes: z.array(z.strictObject({ id: identifiant, titre: z.string().min(1), texte: info(z.string()) })),
    ...verification,
  }),
);

export type Source = z.infer<typeof source>;
/** Ajouté par la construction dans la version arabe. */
export type Localise = { nom_fr?: string; traduction?: 'complete' | 'partielle' | 'absente' };
export type Domaine = z.infer<typeof domaine> & Localise;
export type Metier = z.infer<typeof metier> & Localise;
export type Ecole = z.infer<typeof ecole> & Localise;
export type Filiere = z.infer<typeof filiere> & { secondaire?: boolean };
export type EcoleEcrite = z.infer<typeof ecoleEcrite>;
export type Reseau = z.infer<typeof reseau> & Localise;
export type Concours = z.infer<typeof concours> & Localise;
export type Voies = z.infer<typeof voies>;
export type Seuils = z.infer<typeof seuils>;
export type SeuilsConcours = Seuils['concours'][number];
export type Serie = (typeof SERIES)[number];
export type Checklist = z.infer<typeof checklist>;
export type Questionnaire = z.infer<typeof questionnaire>;
export type Glossaire = z.infer<typeof glossaire>;
export type ApresBac = z.infer<typeof apresBac>;
export type Info<T> = {
  valeur: T | null;
  annee: string | null;
  sources: string[];
  note?: string;
  /** Ajouté par la construction : aucune source officielle ne donne la valeur. */
  secondaire?: boolean;
};

export type Catalogue = {
  domaines: Domaine[];
  metiers: Metier[];
  ecoles: Ecole[];
  reseaux: Reseau[];
  concours: Concours[];
  specialites: z.infer<typeof specialite>[];
  types: z.infer<typeof typeEtablissement>[];
  villes: z.infer<typeof ville>[];
  voies: Voies;
  seuils: Seuils;
  checklist: Checklist;
  questionnaire: Questionnaire;
  glossaire: Glossaire;
  apresBac: ApresBac;
};
