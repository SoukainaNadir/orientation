import { X } from 'lucide-react';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { Link, useLocation } from 'react-router';
import { t } from '../langue/langue.ts';
import { catalogue } from '../modele/catalogue.ts';

const { termes } = catalogue.glossaire;
const mots = new Map(termes.map((m) => [m.id, m]));

const estSigle = (forme: string) => /\p{Lu}.*\p{Lu}/u.test(forme) && !/\s/.test(forme);
const parForme = new Map(termes.flatMap((m) => m.formes.map((f) => [estSigle(f) ? f : f.toLowerCase(), m.id] as const)));
const echapper = (f: string) => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '[ \u00a0]');
const alternatives = (formes: string[]) => [...formes].sort((a, b) => b.length - a.length).map(echapper).join('|');
const toutes = termes.flatMap((m) => m.formes);
// En arabe, « و », « ب », « ل », « ف » et « ك » se collent au mot qui suit.
const motif = new RegExp(`(?<![\\p{L}\\p{N}])([وفبلك]{0,2})(${alternatives(toutes)})(?![\\p{L}\\p{N}])`, 'giu');

function decouper(texte: string, sauf?: string) {
  const morceaux: (string | { id: string; texte: string })[] = [];
  const vus = new Set(sauf ? [sauf] : []);
  let fin = 0;
  for (const trouve of texte.matchAll(motif)) {
    const forme = trouve[2]!.replaceAll('\u00a0', ' ');
    // « est » n'est pas l'EST : un sigle doit être écrit en majuscules.
    const id = parForme.get(forme) ?? parForme.get(forme.toLowerCase());
    if (!id || vus.has(id)) continue;
    vus.add(id);
    morceaux.push(texte.slice(fin, trouve.index), { id, texte: trouve[0] });
    fin = trouve.index + trouve[0].length;
  }
  morceaux.push(texte.slice(fin));
  return morceaux;
}

let ouvert: string | null = null;
const abonnes = new Set<() => void>();
function montrer(id: string | null) {
  ouvert = id;
  abonnes.forEach((f) => f());
}
const abonner = (f: () => void) => {
  abonnes.add(f);
  return () => void abonnes.delete(f);
};

/** Un texte dont les mots du glossaire s'ouvrent au toucher. À ne pas placer dans un lien ou un bouton. */
export function Mots({ children, sauf }: { children: string; sauf?: string }) {
  return decouper(children, sauf).map((m, i) =>
    typeof m === 'string' ? (
      m
    ) : (
      // Un vrai <button> ne se coupe pas en fin de ligne.
      <span
        key={i}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        onClick={() => montrer(m.id)}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          montrer(m.id);
        }}
        className="cursor-pointer underline decoration-majorelle decoration-dotted decoration-2 underline-offset-4"
      >
        {m.texte}
      </span>
    ),
  );
}

export function Definition() {
  const id = useSyncExternalStore(abonner, () => ouvert);
  const mot = id ? mots.get(id) : undefined;
  const cadre = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();

  useEffect(() => montrer(null), [pathname]);
  useEffect(() => {
    if (mot && !cadre.current?.open) cadre.current?.showModal();
    if (!mot) cadre.current?.close();
  }, [mot]);

  return (
    <dialog
      ref={cadre}
      aria-labelledby="mot-titre"
      onClose={() => montrer(null)}
      // Toucher le fond sombre ferme la fenêtre.
      onClick={(e) => e.target === e.currentTarget && montrer(null)}
      className="mx-auto mt-auto mb-0 w-full max-w-2xl rounded-t-3xl bg-white text-encre backdrop:bg-encre/50"
    >
      {mot && (
        <div className="px-5 pt-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
          <div className="flex items-start justify-between gap-3">
            <h2 id="mot-titre" className="pt-1.5 text-xl font-semibold">{mot.terme}</h2>
            <button type="button" aria-label={t('Fermer')} onClick={() => montrer(null)} className="-me-2 grid size-11 shrink-0 place-items-center text-doux">
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <p className="mt-2 text-lg"><Mots sauf={mot.id}>{mot.definition}</Mots></p>
          <Link to="/glossaire" className="mt-3 inline-flex min-h-11 items-center font-medium text-majorelle">{t('Voir tout le glossaire')}</Link>
        </div>
      )}
    </dialog>
  );
}
