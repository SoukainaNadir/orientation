import { enDate, t } from '../langue/langue.ts';
import { aujourdhui } from './catalogue.ts';
import type { Concours } from './schemas.ts';

export type Etape = Concours['sessions'][number]['etapes'][number];

export function periode({ debut, fin }: Etape) {
  if (debut.valeur && fin.valeur && debut.valeur !== fin.valeur) return t('Du {debut} au {fin}', { debut: enDate(debut.valeur), fin: enDate(fin.valeur) });
  if (debut.valeur) return enDate(debut.valeur);
  if (fin.valeur) return t("Jusqu'au {fin}", { fin: enDate(fin.valeur) });
  return null;
}

const dates = (etapes: Etape[]) => etapes.flatMap((e) => e.fin.valeur ?? e.debut.valeur ?? []);

export const estPassee = (etapes: Etape[]) => {
  const d = dates(etapes);
  return d.length > 0 && d.every((x) => x < aujourdhui());
};

export const estDatee = (etapes: Etape[]) => dates(etapes).length > 0;
