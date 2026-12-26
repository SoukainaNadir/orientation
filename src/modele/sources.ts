/** Origine d'une source, déduite de son adresse. */
export type Nature = 'officielle' | 'secondaire' | 'université privée' | 'position';

/** Presse et sites d'orientation admis en complément, jamais comme preuve suffisante. Liste fermée. */
const secondaires = ['9rayti.com', 'tawjihnet.net', 'etudiant.ma', 'moutamadris.ma', 'dreamjob.ma', 'orientation-chabab.com', 'lematin.ma', 'medias24.com'];
const universitesPrivees = ['uir.ac.ma', 'upf.ac.ma', 'upm.ac.ma'];

const appartient = (hote: string, domaines: string[]) => domaines.some((d) => hote === d || hote.endsWith(`.${d}`));

/** `undefined` pour un site qui n'est pas admis. */
export function natureDe(url: string): Nature | undefined {
  const hote = new URL(url).hostname;
  if (hote === 'www.openstreetmap.org' || hote === 'www.wikidata.org') return 'position';
  if (appartient(hote, secondaires)) return 'secondaire';
  if (appartient(hote, universitesPrivees)) return 'université privée';
  return hote.endsWith('.ma') ? 'officielle' : undefined;
}

/** Répertoire destiné aux candidats étrangers : ses conditions d'accès ne valent pas pour un bac marocain. */
export const estAmci = (url: string) => appartient(new URL(url).hostname, ['amci.ma']);
