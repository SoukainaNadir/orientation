/** Origine d'une source, déduite de son adresse. */
export type Nature = 'officielle' | 'secondaire' | 'université privée' | 'position';

/** Presse et sites d'orientation admis en complément, jamais comme preuve suffisante. Liste fermée. */
const secondaires = ['9rayti.com', 'tawjihnet.net', 'tawjih.pro', 'etudiant.ma', 'moutamadris.ma', 'dreamjob.ma', 'orientation-chabab.com', 'lematin.ma', 'medias24.com'];
const universitesPrivees = ['uir.ac.ma', 'upf.ac.ma', 'upm.ac.ma'];

/**
 * Sites officiels hors .ac.ma et .gov.ma : établissements, institutions et organismes publics. Liste fermée, car
 * un média ou une entreprise peut aussi avoir une adresse en .ma. Vérifier qui publie le site avant d'en ajouter un.
 */
const officiels = [
  // Universités et écoles
  'uca.ma', 'ump.ma', 'univh2c.ma', 'aiac.ma', 'az-cpge.ma', 'centrale-casablanca.ma', 'concoursena.ma', 'cope.ma', 'enafes.ma', 'encg-settat.ma', 'encgcasa.ma', 'encgt.ma',
  'ensah.ma', 'ensam-casa.ma', 'fsth.ma', 'groupeiscae.ma', 'inba.ma', 'irfc.ma', 'isadac.ma', 'isitt.ma', 'ism.ma', 'istahttanger.ma', 'lymed.ma',
  // Institutions et organismes
  'abhsebou.ma', 'amci.ma', 'archivesdumaroc.ma', 'casablancacity.ma', 'cese.ma', 'chumarrakech.ma', 'cnesten.org.ma', 'courdescomptes.ma',
  'creditagricole.ma', 'diplomatie.ma', 'far.ma', 'fmh2.ma', 'fmps.ma', 'fnm.ma', 'frmbb.ma', 'hck.ma', 'hcp.ma', 'inrh.ma', 'maroc.ma',
  'marocmeteo.ma', 'onda.ma',
  // Agence de presse publique
  'mapexpress.ma', 'mapnews.ma',
  // Faculté des sciences appliquées de Béni Mellal, ex-faculté polydisciplinaire
  'fpbm.ma',
];

const appartient = (hote: string, domaines: string[]) => domaines.some((d) => hote === d || hote.endsWith(`.${d}`));

/** `undefined` pour un site qui n'est pas admis. */
export function natureDe(url: string): Nature | undefined {
  const hote = new URL(url).hostname;
  if (hote === 'www.openstreetmap.org' || hote === 'www.wikidata.org' || url.startsWith('https://www.google.com/maps')) return 'position';
  if (appartient(hote, secondaires)) return 'secondaire';
  if (appartient(hote, universitesPrivees)) return 'université privée';
  return appartient(hote, ['ac.ma', 'gov.ma', ...officiels]) ? 'officielle' : undefined;
}

/** Répertoire destiné aux candidats étrangers : ses conditions d'accès ne valent pas pour un bac marocain. */
export const estAmci = (url: string) => appartient(new URL(url).hostname, ['amci.ma']);
