import { ExternalLink, MapPin, Star } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { Bandeau, Bientot, Donnee, Donnees, LigneFiche, LigneMetier, Pile, Section, Sources } from '../composants/base.tsx';
import { concoursDeLEcole, domaines, ecoles, metiersDeLEcole, types, villes } from '../modele/catalogue.ts';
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
            {suivie ? 'Dans ma liste' : 'Ajouter à ma liste'}
          </button>
        }
      />
      <p className="px-5 pt-5 text-doux">
        {ville?.nom} ({ville?.region}), établissement {ecole.secteur}
      </p>
      {ecole.coordonnees.valeur && (
        <Link to={`/carte?ecole=${ecole.id}`} className="mx-5 mt-1 inline-flex min-h-11 items-center gap-2 font-medium text-majorelle">
          <MapPin aria-hidden className="size-5" /> Voir sur la carte
        </Link>
      )}

      {suivie && (
        <Section titre="Mon suivi">
          <div className="rounded-2xl bg-white p-4"><SuiviEcole id={ecole.id} /></div>
        </Section>
      )}

      <Section titre="Ce qu'on y fait"><p>{ecole.presentation}</p></Section>
      <Section titre="Pour qui c'est fait"><p>{ecole.pour_qui}</p></Section>

      <Section titre="Y entrer">
        <Donnees>
          <Donnee nom="Bac Sciences Physiques accepté" info={ecole.acces.bac_sciences_physiques} afficher={(v) => v[0]!.toUpperCase() + v.slice(1)} />
          <Donnee nom="Mode d'accès" info={ecole.acces.mode} afficher={(v) => v[0]!.toUpperCase() + v.slice(1)} />
          <Donnee nom="Conditions" info={ecole.acces.conditions} />
          <Donnee nom="Seuil" info={ecole.acces.seuil} />
          <Donnee nom="Frais" info={ecole.frais} />
        </Donnees>
      </Section>

      {concours.length > 0 && (
        <Section titre="Concours">
          <Pile>{concours.map((c) => <LigneFiche key={c.id} vers={`/concours/${c.id}`} titre={c.nom} sous="Épreuves, déroulement et dates" domaine={domaine} />)}</Pile>
        </Section>
      )}

      <Section titre={ecole.formations.length > 1 ? 'Formations' : 'Formation'}>
        <div className="grid gap-3">
          {ecole.formations.map((f) => (
            <article key={f.nom} className="rounded-2xl bg-white px-4 py-3">
              <h3 className="text-lg font-semibold">{f.nom}</h3>
              <dl>
                <Donnee nom="Diplôme" info={f.diplome} />
                <Donnee nom="Durée" info={f.duree_annees} afficher={(v) => `${v} ans`} />
              </dl>
              <p className="border-t border-trait pt-3 text-sm text-doux">Et après : {f.debouches}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section titre="Métiers possibles">
        {metiers.length ? <Pile>{metiers.map((m) => <LigneMetier key={m.id} metier={m} />)}</Pile> : <Bientot>Les fiches métiers arrivent bientôt.</Bientot>}
      </Section>

      {ecole.lien_officiel && (
        <div className="px-5 py-4">
          <a href={ecole.lien_officiel} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-majorelle px-5 font-semibold text-white">
            Ouvrir le site de l'école <ExternalLink aria-hidden className="size-4" />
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
        Statut
        <select
          value={suivie.statut}
          onChange={(e) => modifierEcole(id, { statut: e.target.value as Statut })}
          className="h-12 rounded-xl border border-trait bg-fond px-3 text-base text-encre"
        >
          {STATUTS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-sm text-doux">
        Mes notes
        <textarea
          value={suivie.note}
          onChange={(e) => modifierEcole(id, { note: e.target.value })}
          rows={2}
          placeholder="Ce qui me plaît, mes questions"
          className="field-sizing-content min-h-20 rounded-xl border border-trait bg-fond p-3 text-base text-encre placeholder:text-doux"
        />
      </label>
      <button
        type="button"
        onClick={() => retirerEcole(id)}
        className="min-h-11 justify-self-start text-sm font-medium text-doux underline underline-offset-4"
      >
        Retirer de ma liste{suivie.note && ' (efface aussi la note)'}
      </button>
    </div>
  );
}
