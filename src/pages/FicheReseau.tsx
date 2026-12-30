import { ExternalLink, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { Bandeau, Bientot, Donnee, Donnees, EnGros, LigneEcole, LigneFiche, LigneMetier, Pile, Section, Sources } from '../composants/base.tsx';
import { Seuils } from '../composants/Seuils.tsx';
import { Mots } from '../composants/Mots.tsx';
import { compter, enumerer, majuscule, t } from '../langue/langue.ts';
import { catalogue, domaines, ecolesDuReseau, metiers, reseaux, trouver } from '../modele/catalogue.ts';
import { Introuvable } from './Introuvable.tsx';

/** Ce que les écoles d'un même réseau ont en commun. Chaque école garde sa propre fiche. */
export function FicheReseau() {
  const reseau = reseaux.get(useParams().id ?? '');
  if (!reseau) return <Introuvable />;
  const domaine = domaines.get(reseau.domaines[0]!);
  const ecoles = ecolesDuReseau(reseau.id);
  const concours = catalogue.concours.filter((c) => c.reseaux?.includes(reseau.id));
  const possibles = trouver(metiers, [...new Set(reseau.formations.flatMap((f) => f.metiers))]);

  return (
    <>
      <Bandeau fiche={reseau} domaine={domaine} surtitre={t("Réseau d'écoles")} titre={reseau.nom} voies={[reseau.voie]} />
      <EnGros texte={reseau.en_gros} />
      <Section titre={t("Ce qu'il faut savoir")}><p><Mots>{reseau.presentation}</Mots></p></Section>
      <Section titre={t("Pour qui c'est fait")}><p><Mots>{reseau.pour_qui}</Mots></p></Section>

      <Section titre={t('Écoles du réseau')}>
        {ecoles.length > 0 ? (
          <>
            <Link to={`/carte?type=${reseau.type}`} className="mb-3 inline-flex min-h-11 items-center gap-2 font-medium text-majorelle">
              <MapPin aria-hidden className="size-5" /> {t('Voir ces écoles sur la carte')}
            </Link>
            <Pile>{ecoles.map((e) => <LigneEcole key={e.id} ecole={e} />)}</Pile>
          </>
        ) : (
          <Bientot>{t('Les fiches des écoles arrivent bientôt.')}</Bientot>
        )}
      </Section>

      <Section titre={t('Y entrer')}>
        <Donnees>
          <Donnee nom={t("Moment d'entrée")} info={reseau.acces.niveaux} afficher={(v) => majuscule(enumerer(v.map((n) => t(n))))} />
          <Donnee nom={t('Bac Sciences Physiques accepté')} info={reseau.acces.bac_sciences_physiques} afficher={(v) => majuscule(t(v))} />
          <Donnee nom={t("Mode d'accès")} info={reseau.acces.mode} afficher={(v) => <Mots>{majuscule(t(v))}</Mots>} />
          <Donnee nom={t('Conditions')} info={reseau.acces.conditions} />
          <Donnee nom={t('Seuil')} info={reseau.acces.seuil} />
          <Donnee nom={t('Frais')} info={reseau.frais} />
        </Donnees>
        <div className="mt-4"><Seuils fiche={reseau} /></div>
      </Section>

      {concours.length > 0 && (
        <Section titre={t('Concours')}>
          <Pile>{concours.map((c) => <LigneFiche key={c.id} vers={`/concours/${c.id}`} titre={c.nom} sous={t('Épreuves, déroulement et dates')} domaine={domaine} />)}</Pile>
        </Section>
      )}

      <Section titre={t('Formations')}>
        <div className="grid gap-3">
          {reseau.formations.map((f) => (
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

      {possibles.length > 0 && <Section titre={t('Métiers possibles')}><Pile>{possibles.map((m) => <LigneMetier key={m.id} metier={m} />)}</Pile></Section>}

      {reseau.lien_officiel && (
        <div className="px-5 py-4">
          <a href={reseau.lien_officiel} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-majorelle px-5 font-semibold text-white">
            {t("Ouvrir le site d'inscription")} <ExternalLink aria-hidden className="size-4" />
          </a>
        </div>
      )}
      <Sources fiche={reseau} />
    </>
  );
}
