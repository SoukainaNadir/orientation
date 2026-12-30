import { Link } from 'react-router';
import { t } from '../langue/langue.ts';
import { aujourdhui } from '../modele/catalogue.ts';

type Action = { texte: string; vers?: string };
/** Phases de l'année, sans date exacte : elles changent chaque année. `fin` est le dernier mois de la phase. */
const PHASES: { fin: number; titre: string; actions: Action[] }[] = [
  {
    fin: 5,
    titre: t('De janvier à mai : choisir et se préparer'),
    actions: [
      { texte: t('Explorer les domaines et choisir tes concours'), vers: '/explorer' },
      { texte: t("T'entraîner sur les sujets des années passées") },
      { texte: t('Préparer la candidature aux classes préparatoires, en mai ou en juin'), vers: '/concours/candidature-cpge' },
    ],
  },
  {
    fin: 6,
    titre: t('Juin : le bac'),
    actions: [
      { texte: t('Passer le bac, la priorité du mois'), vers: '/checklist' },
      { texte: t('Candidater aux classes préparatoires, avant les résultats du bac'), vers: '/concours/candidature-cpge' },
      { texte: t('Surveiller les premières inscriptions aux concours'), vers: '/agenda' },
    ],
  },
  {
    fin: 7,
    titre: t('Juillet : les inscriptions et les écrits'),
    actions: [
      { texte: t("T'inscrire aux concours : beaucoup de dates limites sont rapprochées"), vers: '/agenda' },
      { texte: t("Comparer ta note aux seuils, publiés en général vers la mi-juillet"), vers: '/calculateur' },
      { texte: t('Préparer tes papiers et passer les écrits'), vers: '/checklist' },
    ],
  },
  {
    fin: 9,
    titre: t("Août et septembre : les résultats et l'inscription"),
    actions: [
      { texte: t("Suivre les résultats et toutes les listes d'attente"), vers: '/ma-liste' },
      { texte: t("Faire ton inscription dans l'école choisie"), vers: '/checklist' },
    ],
  },
  {
    fin: 12,
    titre: t("D'octobre à décembre : découvrir"),
    actions: [
      { texte: t('Explorer les domaines et les métiers'), vers: '/explorer' },
      { texte: t('Comprendre les voies après le bac'), vers: '/apres-le-bac' },
      { texte: t('Commencer ta liste d\'écoles'), vers: '/ecoles' },
    ],
  },
];

export function EnCeMoment() {
  const mois = Number(aujourdhui().slice(5, 7));
  const phase = PHASES.find((p) => mois <= p.fin)!;
  return (
    <div className="rounded-2xl bg-white p-4">
      <p className="font-semibold">{phase.titre}</p>
      <ul className="mt-1 divide-y divide-trait">
        {phase.actions.map((a) => (
          <li key={a.texte}>
            {a.vers ? (
              <Link to={a.vers} className="flex min-h-12 items-center py-2 font-medium text-majorelle">{a.texte}</Link>
            ) : (
              <p className="flex min-h-12 items-center py-2">{a.texte}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
