// Contrôle les fiches de data/, les assemble pour l'application et liste les liens à vérifier.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { z } from 'zod';
import * as s from '../src/modele/schemas.ts';
import { natureDe } from '../src/modele/sources.ts';
import { fusionner, modeles, orienter, schemaTraduction, type Bilan } from '../src/modele/traductions.ts';

const erreurs: string[] = [];

function lire<T extends z.ZodType>(chemin: string, schema: T): z.infer<T> | undefined {
  let brut: unknown;
  try {
    brut = JSON.parse(readFileSync(chemin, 'utf8'));
  } catch (e) {
    erreurs.push(`${chemin} : JSON illisible (${(e as Error).message})`);
    return undefined;
  }
  const resultat = schema.safeParse(brut);
  if (resultat.success) return resultat.data;
  for (const i of resultat.error.issues) erreurs.push(`${chemin} : ${i.path.join('.') || 'fiche'} : ${i.message}`);
  return undefined;
}

function lireDossier<T extends z.ZodType<{ id: string; nom: string; image: { fichier: string } | null }>>(nom: string, schema: T) {
  const fiches: z.infer<T>[] = [];
  for (const fichier of readdirSync(`data/${nom}`).filter((f) => f.endsWith('.json')).sort()) {
    const chemin = `data/${nom}/${fichier}`;
    const fiche = lire(chemin, schema);
    if (!fiche) continue;
    if (`${fiche.id}.json` !== fichier) erreurs.push(`${chemin} : l'id « ${fiche.id} » doit être le nom du fichier`);
    if (fiche.image && !existsSync(`public/images/${fiche.image.fichier}`))
      erreurs.push(`${chemin} : image absente de public/images : ${fiche.image.fichier}`);
    fiches.push(fiche);
  }
  return fiches.sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
}

const domaines = lireDossier('domaines', s.domaine);
const metiers = lireDossier('metiers', s.metier);
const reseaux = lireDossier('reseaux', s.reseau);
const ecolesEcrites = lireDossier('ecoles', s.ecoleEcrite);
const concours = lireDossier('concours', s.concours);
const specialites = lire('data/specialites.json', z.array(s.specialite)) ?? [];
const types = lire('data/types-etablissement.json', z.array(s.typeEtablissement)) ?? [];
const villes = lire('data/villes.json', z.array(s.ville)) ?? [];
const voies = lire('data/voies.json', s.voies);
const seuils = lire('data/seuils.json', s.seuils);
const checklist = lire('data/checklist.json', s.checklist);
const questionnaire = lire('data/questionnaire.json', s.questionnaire);
const glossaire = lire('data/glossaire.json', s.glossaire);
const apresBac = lire('data/apres-bac.json', s.apresBac);

function relier(origine: string, champ: string, ids: string[], cibles: { id: string }[]) {
  for (const id of ids) if (!cibles.some((c) => c.id === id)) erreurs.push(`${origine} : ${champ} inconnu : ${id}`);
}

/** Complète une fiche d'école avec les informations communes de son réseau, et avec les sources qu'elles citent. */
function heriter(e: s.EcoleEcrite, reseau: s.Reseau | undefined): s.EcoleEcrite {
  if (!reseau) return e;
  const sources = [...e.sources];
  const reprendre = <T>(noeud: T): T => {
    if (Array.isArray(noeud)) return noeud.map(reprendre) as T;
    if (!noeud || typeof noeud !== 'object') return noeud;
    return Object.fromEntries(
      Object.entries(noeud).map(([cle, v]) => {
        if (cle !== 'sources') return [cle, reprendre(v)];
        return [cle, (v as string[]).map((id) => {
          const source = reseau.sources.find((x) => x.id === id)!;
          const connue = sources.find((x) => x.url === source.url && (x.consulte_le || x.id === `reseau-${id}`));
          if (connue) return connue.id;
          const copie = { ...source, id: `reseau-${id}` };
          sources.push(copie);
          return copie.id;
        })];
      }),
    ) as T;
  };
  const { acces } = reseau;
  const age = e.acces?.age ?? (acces.age && reprendre(acces.age));
  return {
    ...e,
    voie: e.voie ?? reseau.voie,
    domaines: e.domaines ?? reseau.domaines,
    pour_qui: e.pour_qui ?? reseau.pour_qui,
    acces: {
      niveaux: e.acces?.niveaux ?? reprendre(acces.niveaux),
      mode: e.acces?.mode ?? reprendre(acces.mode),
      bac_sciences_physiques: e.acces?.bac_sciences_physiques ?? reprendre(acces.bac_sciences_physiques),
      conditions: e.acces?.conditions ?? reprendre(acces.conditions),
      seuil: e.acces?.seuil ?? reprendre(acces.seuil),
      ...(age && { age }),
    },
    formations: e.formations ?? reprendre(reseau.formations),
    frais: e.frais ?? reprendre(reseau.frais),
    sources,
  };
}

const ecoles = ecolesEcrites.flatMap((e) => {
  const reseau = reseaux.find((r) => r.id === e.reseau);
  if (e.reseau && !reseau) erreurs.push(`école ${e.id} : réseau inconnu : ${e.reseau}`);
  if (reseau && reseau.type !== e.type) erreurs.push(`école ${e.id} : son type « ${e.type} » n'est pas celui du réseau, « ${reseau.type} »`);
  const complete = s.ecole.safeParse(heriter(e, reseau));
  if (complete.success) return [complete.data];
  for (const i of complete.error.issues) erreurs.push(`école ${e.id} : ${i.path.join('.') || 'fiche'} : ${i.message}`);
  return [];
});

if (voies && voies.voies.map((v) => v.id).join() !== s.VOIES.join()) erreurs.push(`data/voies.json : il faut les voies ${s.VOIES.join(', ')}, dans cet ordre`);
for (const e of ecoles) if (e.voie_secondaire === e.voie) erreurs.push(`école ${e.id} : voie_secondaire répète voie`);

if (seuils) {
  const blocs = [...seuils.concours.map((c) => ({ nom: c.id, reseaux: c.reseaux ?? [], ecoles: c.ecoles ?? [] })), { nom: 'sans_seuil', ...seuils.sans_seuil }, { nom: 'licence_education', ...seuils.licence_education }];
  for (const b of blocs) {
    relier(`seuils ${b.nom}`, 'réseau', b.reseaux, reseaux);
    relier(`seuils ${b.nom}`, 'école', b.ecoles, ecoles);
    if (b.reseaux.length + b.ecoles.length === 0) erreurs.push(`seuils ${b.nom} : aucune école ni aucun réseau`);
  }
  if (!seuils.sources.some((x) => x.id === seuils.licence_education.source)) erreurs.push('seuils licence_education : source inconnue');
  const cites = blocs.flatMap((b) => [...b.reseaux, ...b.ecoles]);
  for (const id of new Set(cites.filter((x, i) => cites.indexOf(x) !== i))) erreurs.push(`data/seuils.json : ${id} est cité deux fois`);
}

for (const x of specialites) relier(`spécialité ${x.id}`, 'domaine', [x.domaine], domaines);
for (const r of reseaux) {
  relier(`réseau ${r.id}`, 'domaine', r.domaines, domaines);
  relier(`réseau ${r.id}`, 'type', [r.type], types);
  relier(`réseau ${r.id}`, 'métier', r.formations.flatMap((f) => f.metiers), metiers);
}
for (const m of metiers) relier(`métier ${m.id}`, 'domaine', m.domaines, domaines);
for (const e of ecoles) {
  relier(`école ${e.id}`, 'domaine', e.domaines, domaines);
  relier(`école ${e.id}`, 'type', [e.type], types);
  relier(`école ${e.id}`, 'ville', [e.ville], villes);
  relier(`école ${e.id}`, 'spécialité', s.LISTES.flatMap((l) => (e[l] ?? []).flatMap((f) => f.specialites)), specialites);
  relier(`école ${e.id}`, 'métier', e.formations.flatMap((f) => f.metiers), metiers);
}
for (const c of concours) {
  relier(`concours ${c.id}`, 'école', c.ecoles, ecoles);
  relier(`concours ${c.id}`, 'réseau', c.reseaux ?? [], reseaux);
  if (c.ecoles.length === 0 && !c.reseaux?.length) erreurs.push(`concours ${c.id} : aucune école ni aucun réseau`);
}

if (checklist) {
  const ids = checklist.groupes.flatMap((g) => g.elements.map((e) => e.id));
  if (new Set(ids).size !== ids.length) erreurs.push('data/checklist.json : deux éléments portent le même id');
  for (const e of checklist.groupes.flatMap((g) => g.elements))
    relier(`checklist ${e.id}`, 'source', e.sources, checklist.sources);
}

if (questionnaire) {
  const options = questionnaire.questions.flatMap((q) => q.options);
  // Les réponses sont enregistrées par id d'option.
  if (new Set(options.map((o) => o.id)).size !== options.length) erreurs.push('data/questionnaire.json : deux réponses portent le même id');
  for (const o of options) relier(`questionnaire ${o.id}`, 'domaine', o.domaines, domaines);
  const attirantes = questionnaire.questions.filter((q) => q.sens === 'attire').flatMap((q) => q.options);
  for (const d of domaines)
    if (!attirantes.some((o) => o.domaines.includes(d.id))) erreurs.push(`data/questionnaire.json : aucune réponse ne mène à ${d.id}`);
}

if (glossaire) {
  for (const m of glossaire.termes) relier(`glossaire ${m.id}`, 'source', m.sources, glossaire.sources);
  const formes = glossaire.termes.flatMap((m) => m.formes);
  for (const f of formes) if (formes.indexOf(f) !== formes.lastIndexOf(f)) erreurs.push(`data/glossaire.json : « ${f} » appartient à deux mots`);
}
if (apresBac) for (const v of apresBac.voies) relier(`après le bac, ${v.id}`, 'type', v.types, types);

// --- Valeurs sans source officielle : l'application les signale à côté de l'information.

function signaler(noeud: unknown, sources: s.Source[]) {
  if (!noeud || typeof noeud !== 'object') return;
  if ('specialites' in noeud) {
    const f = noeud as s.Filiere;
    if (!f.sources.some((id) => natureDe(sources.find((x) => x.id === id)?.url ?? '') === 'officielle')) f.secondaire = true;
    return;
  }
  if ('valeur' in noeud) {
    const info = noeud as s.Info<unknown>;
    const natures = info.sources.map((id) => natureDe(sources.find((x) => x.id === id)?.url ?? ''));
    if (info.valeur !== null && !natures.includes('officielle') && !natures.includes('position')) info.secondaire = true;
    return;
  }
  for (const v of Object.values(noeud)) signaler(v, sources);
}
if (erreurs.length === 0) for (const f of [...domaines, ...metiers, ...reseaux, ...ecolesEcrites, ...ecoles, ...concours, ...(voies ? [voies] : []), ...(seuils ? [seuils] : []), ...(apresBac ? [apresBac] : [])]) signaler(f, f.sources);

// --- Traductions arabes : un fichier par fiche dans data/ar/, tous facultatifs.

const avertissements: string[] = [];

function traduire<T>(nom: keyof typeof modeles, chemin: string, fr: T): { fiche: T; bilan: Bilan } {
  const modele = modeles[nom];
  const ar = existsSync(chemin) ? lire(chemin, schemaTraduction(modele)) : undefined;
  const bilan: Bilan = { traduits: 0, manquants: 0, avertir: (m) => avertissements.push(m) };
  return { fiche: fusionner(modele, fr, ar, chemin, bilan) as T, bilan };
}

function traduireDossier<T extends { id: string; nom: string }>(nom: 'domaines' | 'metiers' | 'ecoles' | 'reseaux' | 'concours', fiches: T[]) {
  if (existsSync(`data/ar/${nom}`))
    for (const f of readdirSync(`data/ar/${nom}`).filter((f) => f.endsWith('.json')))
      if (!fiches.some((x) => `${x.id}.json` === f)) erreurs.push(`data/ar/${nom}/${f} : aucune fiche française ne porte cet id`);
  return fiches
    .map((fr): T & s.Localise => {
      const { fiche, bilan } = traduire(nom, `data/ar/${nom}/${fr.id}.json`, fr);
      if ('sigle' in fiche && typeof fiche.sigle === 'string') Object.assign(fiche, { sigle: orienter(fiche.sigle) });
      return { ...fiche, nom_fr: fr.nom, traduction: bilan.traduits === 0 ? 'absente' : bilan.manquants > 0 ? 'partielle' : 'complete' };
    })
    .sort((a, b) => a.nom.localeCompare(b.nom, 'ar'));
}

const reseauxArabes = traduireDossier('reseaux', reseaux);
const ecolesArabes = traduireDossier('ecoles', ecolesEcrites).map((e) => {
  const reseau = reseauxArabes.find((r) => r.id === e.reseau);
  // Les textes repris du réseau comptent dans l'état de la traduction.
  const traduction = !reseau || reseau.traduction === e.traduction ? e.traduction : 'partielle';
  return { ...heriter(e, reseau), traduction } as s.Ecole;
});

const arabe = {
  domaines: traduireDossier('domaines', domaines),
  metiers: traduireDossier('metiers', metiers),
  ecoles: ecolesArabes,
  reseaux: reseauxArabes,
  specialites: traduire('specialites', 'data/ar/specialites.json', specialites).fiche,
  concours: traduireDossier('concours', concours),
  types: traduire('types', 'data/ar/types-etablissement.json', types).fiche,
  villes: traduire('villes', 'data/ar/villes.json', villes).fiche,
  voies: traduire('voies', 'data/ar/voies.json', voies).fiche,
  seuils: traduire('seuils', 'data/ar/seuils.json', seuils).fiche,
  checklist: traduire('checklist', 'data/ar/checklist.json', checklist).fiche,
  questionnaire: traduire('questionnaire', 'data/ar/questionnaire.json', questionnaire).fiche,
  apresBac: traduire('apresBac', 'data/ar/apres-bac.json', apresBac).fiche,
  glossaire: traduire('glossaire', 'data/ar/glossaire.json', glossaire).fiche,
};
// Écritures arabes des mots du glossaire. Les écritures françaises restent reconnues dans les fiches non traduites.
const formesArabes = lire('data/ar/glossaire-formes.json', z.record(z.string(), z.array(z.string().min(2)).min(1))) ?? {};
if (arabe.glossaire) {
  relier('data/ar/glossaire-formes.json', 'mot', Object.keys(formesArabes), arabe.glossaire.termes);
  arabe.glossaire.termes = arabe.glossaire.termes.map((m) => ({ ...m, formes: [...m.formes, ...(formesArabes[m.id] ?? [])] }));
}

if (erreurs.length > 0 || !voies || !seuils || !checklist || !questionnaire || !glossaire || !apresBac) {
  console.error(`${erreurs.length} erreur(s) dans les fiches :\n- ${erreurs.join('\n- ')}`);
  process.exit(1);
}

const catalogue: s.Catalogue = { domaines, metiers, ecoles, reseaux, concours, specialites, types, villes, voies, seuils, checklist, questionnaire, glossaire, apresBac };
mkdirSync('src/genere', { recursive: true });
// Espaces insécables avant « : ; ? ! % » et dans les guillemets, pour éviter une ponctuation seule en début de ligne.
const ecrire = (fichier: string, contenu: unknown) =>
  writeFileSync(`src/genere/${fichier}`, JSON.stringify(contenu).replace(/ (?=[:;?!»%])|(?<=«) /g, '\u00a0'));
ecrire('catalogue.json', catalogue);
ecrire('catalogue.ar.json', arabe);

// --- LIENS_A_VERIFIER.md

function valeursPour(noeud: unknown, idSource: string, chemin: string[] = []): string[] {
  if (!noeud || typeof noeud !== 'object') return [];
  if ('specialites' in noeud) {
    const f = noeud as s.Filiere;
    if (!f.sources.includes(idSource)) return [];
    const precisions = [f.places && `${f.places} places`, f.annee].filter(Boolean).join(', ');
    return [`${chemin[0]!.replaceAll('_', ' ')} : ${f.nom}${precisions && ` (${precisions})`}`];
  }
  if ('valeur' in noeud) {
    const { valeur, sources } = noeud as s.Info<unknown>;
    if (valeur === null || !sources.includes(idSource)) return [];
    const texte = Array.isArray(valeur) ? valeur.join(', ') : typeof valeur === 'object' ? Object.entries(valeur).map(([c, v]) => (v === true ? c : v)).join(', ') : String(valeur);
    const nom = chemin.filter((c) => !/^\d+$/.test(c)).join(' / ').replaceAll('_', ' ');
    return [`${nom} : ${texte}`];
  }
  return Object.entries(noeud).flatMap(([cle, v]) => valeursPour(v, idSource, [...chemin, cle]));
}

const mentions = { officielle: '', position: '', secondaire: ' **(source secondaire)**', 'université privée': ' **(source secondaire, université privée)**' };
const sections: string[] = [];
for (const [titre, fiches] of [
  ['Réseaux', reseaux],
  ['Écoles', ecolesEcrites],
  ['Concours', concours],
  ['Métiers', metiers],
  ['Domaines', domaines],
  ["Voies d'études", [{ nom: 'Les trois voies', ...voies }]],
  ['Historique des seuils', [{ nom: 'Seuils de présélection', ...seuils, concours: seuils.concours.map((c) => ({ [c.nom]: c.series })) }]],
  ['Après le bac', [{ nom: 'Comment ça marche après le bac au Maroc', ...apresBac }]],
  [
    'Glossaire',
    [{ nom: 'Définitions', ...glossaire, termes: glossaire.termes.map((m) => ({ [m.terme]: { valeur: m.definition, sources: m.sources } })) }],
  ],
  ['Checklist', [{ nom: 'Documents à préparer', ...checklist }]],
] as const) {
  const restantes = fiches.filter((f) => f.statut_verification === 'à vérifier');
  if (restantes.length === 0) continue;
  sections.push(`## ${titre}\n`);
  for (const f of restantes) {
    sections.push(`### ${f.nom}\n`);
    for (const src of f.sources) {
      sections.push(`- [ ] [${src.titre}](${src.url})${mentions[natureDe(src.url) ?? 'officielle']}${src.consulte_le ? '' : ' (page pas encore ouverte)'}`);
      for (const v of valeursPour(f, src.id)) sections.push(`  - ${v}`);
    }
    sections.push('');
  }
}
writeFileSync(
  'LIENS_A_VERIFIER.md',
  `# Liens à vérifier\n\nFichier généré par \`npm run catalogue\` : ne pas le modifier à la main.\nSous chaque lien figurent les informations à contrôler sur la page.\n\n${readFileSync('data/points-a-regarder.md', 'utf8')}\n${sections.join('\n').trim() || 'Toutes les fiches sont vérifiées.'}\n`,
);

console.log(`${domaines.length} domaines, ${metiers.length} métiers, ${ecoles.length} écoles, ${reseaux.length} réseaux, ${concours.length} concours : fiches valides.`);
const completes = [arabe.domaines, arabe.metiers, arabe.ecoles, arabe.reseaux, arabe.concours].flat().filter((f) => f.traduction === 'complete').length;
console.log(`Arabe : ${completes} fiches entièrement traduites sur ${domaines.length + metiers.length + ecoles.length + reseaux.length + concours.length}.`);
if (avertissements.length > 0) console.warn(`Traductions à revoir (le français s'affiche à la place) :\n- ${avertissements.join('\n- ')}`);
