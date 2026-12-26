import { ExternalLink, MapPin, Star } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { Bandeau, Bientot, Donnee, Donnees, EnGros, Filiere, LigneFiche, LigneMetier, LigneReseau, Pile, Section, Sources, TITRES } from '../composants/base.tsx';
import { Mots } from '../composants/Mots.tsx';
import { compter, enArabe, enumerer, majuscule, t, virgule } from '../langue/langue.ts';
import { concoursDeLEcole, domaines, ecoles, filieresDeLEcole, metiersDeLEcole, reseaux, types, villes } from '../modele/catalogue.ts';
import { ajouterEcole, modifierEcole, retirerEcole, STATUTS, useSuivi, type Statut } from '../suivi/suivi.ts';
import { Introuvable } from './Introuvable.tsx';

export function FicheEcole() {
  const ecole = ecoles.get(useParams().id ?? '');
  const suivi = useSuivi();
  if (!ecole) return <Introuvable />;
  const suivie = suivi.ecoles[ecole.id];
  const domaine = domaines.get(ecole.domaines[0]!);
  const concours = concoursDeLEcole(ecole.id);
  const metiers = metiersDeLEcole(ecole);
  const reseau = reseaux.get(ecole.reseau ?? '');
  const ville = villes.get(ecole.ville);

  return (
    <>
      <Bandeau
        fiche={ecole}
        domaine={domaine}
        surtitre={ecole.sigle ?? types.get(ecole.type)?.nom}
        titre={ecole.nom}
        action={
          <button
            type="button"
            aria-pressed={Boolean(suivie)}
            onClick={() => (suivie ? null : ajouterEcole(ecole.id))}
            disabled={Boolean(suivie)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 font-semibold text-encre"
          >
            <Star aria-hidden className={`size-5 ${suivie ? 'fill-safran text-safran' : ''}`} />
            {suivie ? t('Dans ma liste') : t('Ajouter à ma liste')}
          </button>
        }
      />
      {enArabe && ecole.nom_fr !== ecole.nom && <p lang="fr" className="px-5 pt-5 font-medium">{ecole.nom_fr}</p>}
      <p className="px-5 pt-5 text-doux">
        {ville?.nom} ({ville?.region}){virgule}{t(`établissement ${ecole.secteur}` as const)}
      </p>
      {ecole.coordonnees.valeur && (
        <Link to={`/carte?ecole=${ecole.id}`} className="mx-5 mt-1 inline-flex min-h-11 items-center gap-2 font-medium text-majorelle">
          <MapPin aria-hidden className="size-5" /> {t('Voir sur la carte')}
        </Link>
      )}

      {suivie && (
        <Section titre={t('Mon suivi')}>
          <div className="rounded-2xl bg-white p-4"><SuiviEcole id={ecole.id} /></div>
        </Section>
      )}

      <EnGros texte={ecole.en_gros} />
      <Section titre={t("Ce qu'on y fait")}><p><Mots>{ecole.presentation}</Mots></p></Section>
      <Section titre={t("Pour qui c'est fait")}><p><Mots>{ecole.pour_qui}</Mots></p></Section>

      <Section titre={t('Y entrer')}>
        <Donnees>
          <Donnee nom={t("Moment d'entrée")} info={ecole.acces.niveaux} afficher={(v) => majuscule(enumerer(v.map((n) => t(n))))} />
          <Donnee nom={t('Bac Sciences Physiques accepté')} info={ecole.acces.bac_sciences_physiques} afficher={(v) => majuscule(t(v))} />
          <Donnee nom={t("Mode d'accès")} info={ecole.acces.mode} afficher={(v) => <Mots>{majuscule(t(v))}</Mots>} />
          <Donnee nom={t('Conditions')} info={ecole.acces.conditions} />
          <Donnee nom={t('Seuil')} info={ecole.acces.seuil} />
          <Donnee nom={t('Frais')} info={ecole.frais} />
        </Donnees>
      </Section>

      {reseau && <Section titre={t('Son réseau')}><LigneReseau reseau={reseau} /></Section>}

      {concours.length > 0 && (
        <Section titre={t('Concours')}>
          <Pile>{concours.map((c) => <LigneFiche key={c.id} vers={`/concours/${c.id}`} titre={c.nom} sous={t('Épreuves, déroulement et dates')} domaine={domaine} />)}</Pile>
        </Section>
      )}

      <Section titre={ecole.formations.length > 1 ? t('Formations') : t('Formation')}>
        <div className="grid gap-3">
          {ecole.formations.map((f) => (
            <article key={f.nom} className="rounded-2xl bg-white px-4 py-3">
              <h3 className="text-lg font-semibold">{f.nom}</h3>
              <dl>
                <Donnee nom={t('Diplôme')} info={f.diplome} />
                <Donnee nom={t('Durée')} info={f.duree_annees} afficher={(v) => compter(v, 'an')} />
              </dl>
              <p className="border-t border-trait pt-3 text-sm text-doux">{t('Et après : ')}<Mots>{f.debouches}</Mots></p>
            </article>
          ))}
        </div>
      </Section>

      {filieresDeLEcole(ecole).map(({ liste, filieres }) => {
        const annees = [...new Set(filieres.map((f) => f.annee))];
        return (
          <Section key={liste} titre={t(TITRES[liste])}>
            <ul className="divide-y divide-trait rounded-2xl bg-white px-4 py-1">
              {filieres.map((f) => <Filiere key={f.nom} filiere={f} />)}
            </ul>
            <p className="mt-2 text-sm text-doux">
              {annees.length === 1 && annees[0] ? t('Liste pour {annee}, à vérifier.', { annee: annees[0] }) : t("Liste relevée sur le site de l'école, sans année indiquée. À vérifier.")}
            </p>
          </Section>
        );
      })}

      <Section titre={t('Métiers possibles')}>
        {metiers.length ? <Pile>{metiers.map((m) => <LigneMetier key={m.id} metier={m} />)}</Pile> : <Bientot>{t('Les fiches métiers arrivent bientôt.')}</Bientot>}
      </Section>

      {ecole.lien_officiel && (
        <div className="px-5 py-4">
          <a href={ecole.lien_officiel} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-majorelle px-5 font-semibold text-white">
            {t("Ouvrir le site de l'école")} <ExternalLink aria-hidden className="size-4" />
          </a>
        </div>
      )}
      <Sources fiche={ecole} />
    </>
  );
}

export function SuiviEcole({ id }: { id: string }) {
  const suivie = useSuivi().ecoles[id];
  if (!suivie) return null;
  return (
    <div className="grid gap-3">
      <label className="grid gap-1 text-sm text-doux">
        {t('Statut')}
        <select
          value={suivie.statut}
          onChange={(e) => modifierEcole(id, { statut: e.target.value as Statut })}
          className="h-12 rounded-xl border border-trait bg-fond px-3 text-base text-encre"
        >
          {STATUTS.map((s) => <option key={s} value={s}>{t(s)}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-sm text-doux">
        {t('Mes notes')}
        <textarea
          value={suivie.note}
          onChange={(e) => modifierEcole(id, { note: e.target.value })}
          rows={2}
          placeholder={t('Ce qui me plaît, mes questions')}
          className="field-sizing-content min-h-20 rounded-xl border border-trait bg-fond p-3 text-base text-encre placeholder:text-doux"
        />
      </label>
      <button
        type="button"
        onClick={() => retirerEcole(id)}
        className="min-h-11 justify-self-start text-sm font-medium text-doux underline underline-offset-4"
      >
        {t('Retirer de ma liste')}{suivie.note && t(' (efface aussi la note)')}
      </button>
    </div>
  );
}
