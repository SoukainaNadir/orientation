import { SlidersHorizontal } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router';
import { comparer, compter, majuscule, t } from '../langue/langue.ts';
import { catalogue, specialitesDeLEcole } from '../modele/catalogue.ts';
import { CLES } from '../modele/filtres.ts';
import { NIVEAUX } from '../modele/schemas.ts';

const typesUtilises = catalogue.types.filter((t) => catalogue.ecoles.some((e) => e.type === t.id));
const domainesUtilises = catalogue.domaines.filter((d) => catalogue.ecoles.some((e) => e.domaines.includes(d.id)));
const specialitesUtilisees = new Set(catalogue.ecoles.flatMap((e) => [...specialitesDeLEcole(e)]));
const specialitesParDomaine = catalogue.domaines
  .map((d) => ({ domaine: d, specialites: catalogue.specialites.filter((s) => s.domaine === d.id && specialitesUtilisees.has(s.id)) }))
  .filter((g) => g.specialites.length > 0);
const villesUtilisees = catalogue.villes
  .filter((v) => catalogue.ecoles.some((e) => e.ville === v.id))
  .sort((a, b) => comparer(a.nom, b.nom));
const regions = [...new Set(villesUtilisees.map((v) => v.region))].sort((a, b) => comparer(a, b));

function Choix({ nom, valeur, changer, children }: { nom: string; valeur: string; changer: (v: string) => void; children: ReactNode }) {
  return (
    <label className="grid gap-1 text-sm text-doux">
      {nom}
      <select value={valeur} onChange={(e) => changer(e.target.value)} className="h-11 w-full rounded-xl border border-trait bg-white px-3 text-base text-encre">
        {children}
      </select>
    </label>
  );
}

export function Filtres({ resultats }: { resultats: number }) {
  const [p, changer] = useSearchParams();
  const [ouvert, setOuvert] = useState(false);
  const types = p.getAll('type');
  const actifs = CLES.filter((c) => p.has(c)).length;
  const replies = ['domaine', 'lieu', 'secteur', 'concours'].filter((c) => p.has(c)).length;

  const modifier = (f: (q: URLSearchParams) => void) => {
    const q = new URLSearchParams(p);
    q.delete('ecole');
    f(q);
    changer(q, { replace: true });
  };
  const poser = (cle: string) => (v: string) => modifier((q) => (v ? q.set(cle, v) : q.delete(cle)));

  return (
    <div className="px-5 pb-3">
      <div role="group" aria-label={t("Type d'établissement")} className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none]">
        {typesUtilises.map((t) => {
          const choisi = types.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={choisi}
              title={t.nom_complet}
              onClick={() =>
                modifier((q) => {
                  q.delete('type');
                  (choisi ? types.filter((x) => x !== t.id) : [...types, t.id]).forEach((x) => q.append('type', x));
                })
              }
              className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border-2 bg-white px-4 font-medium"
              style={{ borderColor: choisi ? t.couleur : 'transparent' }}
            >
              <span className="size-3 rounded-full" style={{ backgroundColor: t.couleur }} />
              {t.nom}
            </button>
          );
        })}
      </div>
      <div className="mt-3">
        <Choix nom={t('Voie')} valeur={p.get('voie') ?? ''} changer={poser('voie')}>
          <option value="">{t('Toutes')}</option>
          {catalogue.voies.voies.map((v) => <option key={v.id} value={v.id}>{v.nom}</option>)}
        </Choix>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Choix nom={t('Spécialité')} valeur={p.get('specialite') ?? ''} changer={poser('specialite')}>
          <option value="">{t('Toutes')}</option>
          {specialitesParDomaine.map(({ domaine, specialites }) => (
            <optgroup key={domaine.id} label={domaine.nom}>
              {specialites.map((s) => <option key={s.id} value={s.id}>{s.nom}</option>)}
            </optgroup>
          ))}
        </Choix>
        <Choix nom={t("Moment d'entrée")} valeur={p.get('niveau') ?? ''} changer={poser('niveau')}>
          <option value="">{t('Tous')}</option>
          {NIVEAUX.map((n) => <option key={n} value={n}>{majuscule(t(n))}</option>)}
        </Choix>
      </div>
      {p.has('specialite') && (
        <p className="mt-2 text-sm text-doux">{t("Seules les écoles dont la liste des filières est déjà remplie apparaissent avec ce filtre.")}</p>
      )}
      <div className="mt-2 flex items-center justify-between gap-3">
        <button type="button" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)} className="flex min-h-11 items-center gap-2 font-medium text-majorelle">
          <SlidersHorizontal aria-hidden className="size-5" />
          {replies ? t('Filtres ({n})', { n: replies }) : t('Plus de filtres')}
        </button>
        <p role="status" className="text-sm text-doux">{compter(resultats, 'ecole')}</p>
      </div>
      {ouvert && (
        <div className="mt-1 grid grid-cols-2 gap-3 pb-2">
          <Choix nom={t('Domaine')} valeur={p.get('domaine') ?? ''} changer={poser('domaine')}>
            <option value="">{t('Tous')}</option>
            {domainesUtilises.map((d) => <option key={d.id} value={d.id}>{d.nom}</option>)}
          </Choix>
          <Choix nom={t('Ville ou région')} valeur={p.get('lieu') ?? ''} changer={poser('lieu')}>
            <option value="">{t('Partout')}</option>
            <optgroup label={t('Villes')}>{villesUtilisees.map((v) => <option key={v.id} value={`ville:${v.id}`}>{v.nom}</option>)}</optgroup>
            <optgroup label={t('Régions')}>{regions.map((r) => <option key={r} value={`region:${r}`}>{r}</option>)}</optgroup>
          </Choix>
          <Choix nom={t('Public ou privé')} valeur={p.get('secteur') ?? ''} changer={poser('secteur')}>
            <option value="">{t('Les deux')}</option>
            <option value="public">{t('Public')}</option>
            <option value="privé">{t('Privé')}</option>
          </Choix>
          <Choix nom={t('Concours')} valeur={p.get('concours') ?? ''} changer={poser('concours')}>
            <option value="">{t('Avec ou sans')}</option>
            <option value="avec">{t('Avec concours')}</option>
            <option value="sans">{t('Sans concours')}</option>
          </Choix>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <label className="flex min-h-11 items-center gap-3">
          <input type="checkbox" checked={p.has('liste')} onChange={(e) => poser('liste')(e.target.checked ? 'oui' : '')} className="size-5 accent-majorelle" />
          {t('Seulement ma liste')}
        </label>
        {actifs > 0 && (
          <button type="button" onClick={() => modifier((q) => CLES.forEach((c) => q.delete(c)))} className="min-h-11 text-sm font-medium text-doux underline underline-offset-4">
            {t('Tout effacer')}
          </button>
        )}
      </div>
    </div>
  );
}
