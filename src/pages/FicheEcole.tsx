import { ExternalLink, MapPin, Navigation, Star, WifiOff } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { AVerifier, Bandeau, Bientot, Depliable, Donnee, Donnees, EnGros, Filiere, LigneMetier, LigneReseau, Pile, Section, Sources, SourceSecondaire, Texte, TITRES } from '../composants/base.tsx';
import { Mots } from '../composants/Mots.tsx';
import { Secours, useEnLigne } from '../composants/Secours.tsx';
import { Seuils } from '../composants/Seuils.tsx';
import { Session } from '../composants/Session.tsx';
import { compter, enArabe, enumerer, majuscule, t, virgule } from '../langue/langue.ts';
import { concoursDeLEcole, domaines, ecoles, filieresDeLEcole, metiersDeLEcole, reseaux, types, villes } from '../modele/catalogue.ts';
import type { Concours, Ecole, Info } from '../modele/schemas.ts';
import { ajouterEcole, modifierEcole, retirerEcole, STATUTS, useSuivi, type Statut } from '../suivi/suivi.ts';
import { Introuvable } from './Introuvable.tsx';

const MiniCarte = lazy(() => import('../composants/MoteurCarte.tsx').then((m) => ({ default: m.MiniCarte })));

/** Information que la fiche ne contient pas encore : elle s'affiche « à vérifier ». */
const INCONNUE: Info<string> = { valeur: null, annee: null, sources: [] };

/** L'encadré va à l'essentiel : la note et l'année restent dans les sections. */
const court = <T,>({ note: _, ...info }: Info<T>): Info<T> => ({ ...info, annee: null });

export function FicheEcole() {
  const ecole = ecoles.get(useParams().id ?? '');
  const suivi = useSuivi();
  if (!ecole) return <Introuvable />;
  const suivie = suivi.ecoles[ecole.id];
  const concours = concoursDeLEcole(ecole.id);
  const metiers = metiersDeLEcole(ecole);
  const reseau = reseaux.get(ecole.reseau ?? '');
  const listes = filieresDeLEcole(ecole);
  const plusieurs = ecole.formations.length > 1;

  return (
    // La clé referme les sections quand on passe d'une école à une autre.
    <article key={ecole.id}>
      <Bandeau
        fiche={ecole}
        domaine={domaines.get(ecole.domaines[0]!)}
        surtitre={ecole.sigle ?? types.get(ecole.type)?.nom}
        titre={ecole.nom}
        sous={`${villes.get(ecole.ville)?.nom}${virgule}${t(ecole.reconnu_etat?.valeur === 'oui' ? "établissement privé reconnu par l'État" : `établissement ${ecole.secteur}`)}`}
        voies={[ecole.voie, ...(ecole.voie_secondaire ? [ecole.voie_secondaire] : [])]}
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

      {suivie && (
        <Section titre={t('Mon suivi')}>
          <div className="rounded-2xl bg-white p-4"><SuiviEcole id={ecole.id} /></div>
        </Section>
      )}

      <EnBref ecole={ecole} concours={concours} />

      <div className="mt-3 border-t border-trait">
        <Depliable titre={t('Présentation')} ouvert>
          <div className="-mx-5 -mt-5 empty:hidden"><EnGros texte={ecole.en_gros} /></div>
          <p><Mots>{ecole.presentation}</Mots></p>
          <SousTitre titre={t("Pour qui c'est fait")}><p><Mots>{ecole.pour_qui}</Mots></p></SousTitre>
          {reseau && <SousTitre titre={t('Son réseau')}><LigneReseau reseau={reseau} /></SousTitre>}
        </Depliable>

        <Depliable titre={t('Filières')}>
          {listes.length === 0 && <Bientot>{t('La liste détaillée des filières reste à vérifier.')}</Bientot>}
          {listes.map(({ liste, filieres }) => {
            const annees = [...new Set(filieres.map((f) => f.annee))];
            return (
              <SousTitre key={liste} titre={t(TITRES[liste])}>
                <ul className="divide-y divide-trait rounded-2xl bg-white px-4 py-1">
                  {filieres.map((f) => <Filiere key={f.nom} filiere={f} />)}
                </ul>
                <p className="mt-2 text-sm text-doux">
                  {annees.length === 1 && annees[0] ? t('Liste pour {annee}, à vérifier.', { annee: annees[0] }) : t("Liste relevée sur le site de l'école, sans année indiquée. À vérifier.")}
                </p>
              </SousTitre>
            );
          })}
          <SousTitre titre={plusieurs ? t('Diplômes préparés') : t('Diplôme préparé')}>
            <div className="grid gap-3">
              {ecole.formations.map((f) => (
                <div key={f.nom} className="rounded-2xl bg-white px-4 py-3">
                  <h4 className="font-semibold">{f.nom}</h4>
                  <dl>
                    <Donnee nom={t('Diplôme')} info={f.diplome} />
                    <Donnee nom={t('Durée')} info={f.duree_annees} afficher={(v) => compter(v, 'an')} />
                  </dl>
                </div>
              ))}
            </div>
          </SousTitre>
        </Depliable>

        <Depliable titre={t("Conditions d'admission")}>
          <Donnees>
            <Donnee nom={t("Moment d'entrée")} info={ecole.acces.niveaux} afficher={(v) => majuscule(enumerer(v.map((n) => t(n))))} />
            <Donnee nom={t("Mode d'accès")} info={ecole.acces.mode} afficher={(v) => <Mots>{majuscule(t(v))}</Mots>} />
            <Donnee nom={t('Bac Sciences Physiques accepté')} info={ecole.acces.bac_sciences_physiques} afficher={(v) => majuscule(t(v))} />
            <Donnee nom={t('Bacs et conditions')} info={ecole.acces.conditions} />
            <Donnee nom={t('Seuil')} info={ecole.acces.seuil} />
            <Donnee nom={t('Âge')} info={ecole.acces.age ?? INCONNUE} />
          </Donnees>
          <Seuils fiche={ecole} />
        </Depliable>

        <Depliable titre={t('Concours')}>
          {concours.length === 0 && <SansFicheConcours mode={ecole.acces.mode.valeur} />}
          {concours.map((c) => (
            <section key={c.id}>
              <h3 className="mb-3 text-lg font-semibold">{c.nom}</h3>
              <div className="mb-3 rounded-2xl bg-white px-4 py-3">
                <h4 className="mb-1 font-semibold">{t('Épreuves')}</h4>
                <Texte info={c.epreuves} afficher={(v) => <ul className="list-disc ps-5">{v.map((e) => <li key={e}><Mots>{e}</Mots></li>)}</ul>} />
              </div>
              {c.sessions.length === 0 && <Bientot>{t('Les dates officielles restent à vérifier.')}</Bientot>}
              {c.sessions.map((s) => <Session key={s.annee} session={s} />)}
              <Link to={`/concours/${c.id}`} className="inline-flex min-h-11 items-center font-medium text-majorelle">
                {t('Déroulement et inscription')}
              </Link>
            </section>
          ))}
        </Depliable>

        <Depliable titre={t('Débouchés')}>
          {ecole.formations.map((f) => (
            <div key={f.nom}>
              {plusieurs && <h3 className="font-semibold">{f.nom}</h3>}
              <p><Mots>{f.debouches}</Mots></p>
            </div>
          ))}
          <SousTitre titre={t('Métiers possibles')}>
            {metiers.length ? <Pile>{metiers.map((m) => <LigneMetier key={m.id} metier={m} />)}</Pile> : <Bientot>{t('Les fiches métiers arrivent bientôt.')}</Bientot>}
          </SousTitre>
        </Depliable>

        <Depliable titre={t('Frais')}><div><Texte info={ecole.frais} /></div></Depliable>
      </div>

      <OuCEst ecole={ecole} />
      <Sources fiche={ecole} />
    </article>
  );
}

const SousTitre = ({ titre, children }: { titre: string; children: ReactNode }) => (
  <section>
    <h3 className="mb-2 text-lg font-semibold">{titre}</h3>
    {children}
  </section>
);

function EnBref({ ecole, concours }: { ecole: Ecole; concours: Concours[] }) {
  const { mode, niveaux } = ecole.acces;
  const { formations } = ecole;
  const connus = formations.filter((f) => f.diplome.valeur !== null);
  const diplomes = [...new Map((connus.length ? connus : formations).map((f) => [f.diplome.valeur, f.diplome])).values()];
  const durees = [...new Set(formations.map((f) => f.duree_annees.valeur))];
  const site = ecole.lien_officiel;
  return (
    <section className="px-5 pt-6 pb-3">
      <h2 className="mb-3 text-xl font-semibold">{t('En bref')}</h2>
      <dl className="rounded-2xl border border-trait bg-white px-4 py-1">
        <Ligne nom={t('Secteur')}>{majuscule(t(ecole.secteur))}</Ligne>
        {ecole.secteur === 'privé' && (
          <Donnee nom={t("Reconnu par l'État")} info={ecole.reconnu_etat ?? INCONNUE} afficher={(v) => majuscule(t(v as 'oui' | 'non'))} />
        )}
        <Ligne nom={t('Ville')}>{villes.get(ecole.ville)?.nom} ({villes.get(ecole.ville)?.region})</Ligne>
        <Donnee nom={t('Adresse')} info={ecole.adresse ?? INCONNUE} afficher={(v) => v} />
        <Ligne nom={t('Site officiel')}>
          {site ? (
            <a href={site} target="_blank" rel="noreferrer" className="inline-flex min-h-8 items-center gap-1.5 text-majorelle">
              <bdi className="break-all">{new URL(site).hostname.replace(/^www\./, '')}</bdi>
              <ExternalLink aria-label={t('(nouvel onglet)')} className="size-4 shrink-0" />
            </a>
          ) : (
            <AVerifier />
          )}
        </Ligne>
        <Donnee
          nom={t('Téléphone')}
          info={ecole.telephone ?? INCONNUE}
          afficher={(v) => <a href={`tel:+212${v.slice(1).replaceAll(' ', '')}`} dir="ltr" className="inline-flex min-h-8 items-center text-majorelle">{v}</a>}
        />
        <Donnee nom={t('Accès')} info={court(niveaux)} afficher={(v) => majuscule(enumerer(v.map((n) => t(n))))} />
        {mode.valeur === null && concours.length > 0 ? (
          <Ligne nom={t('Concours')}>{majuscule(t('oui'))}</Ligne>
        ) : (
          <Donnee
            nom={t('Concours')}
            info={court(mode)}
            afficher={(v) => (v === 'concours' ? majuscule(t('oui')) : `${majuscule(t('non'))}${virgule}${t(v)}`)}
          />
        )}
        {durees.length === 1 ? (
          <Donnee nom={t('Durée')} info={court(formations[0]!.duree_annees)} afficher={(v) => compter(v, 'an')} />
        ) : (
          <Ligne nom={t('Durée')}>
            <ul>
              {formations.map((f) => (
                <li key={f.nom}>
                  {f.duree_annees.valeur === null ? <AVerifier /> : compter(f.duree_annees.valeur, 'an')}
                  <span className="font-normal"> (<bdi>{f.nom}</bdi>)</span>
                </li>
              ))}
            </ul>
            {formations.some((f) => (f.duree_annees as Info<number>).secondaire) && <SourceSecondaire />}
          </Ligne>
        )}
        {diplomes.length === 1 ? (
          <Donnee nom={t('Diplôme')} info={court(diplomes[0]!)} />
        ) : (
          <Ligne nom={t('Diplômes')}>
            <ul>{diplomes.map((d) => <li key={d.valeur}>{d.valeur === null ? <AVerifier /> : <Mots>{d.valeur}</Mots>}</li>)}</ul>
            {diplomes.some((d: Info<string>) => d.secondaire) && <SourceSecondaire />}
          </Ligne>
        )}
      </dl>
    </section>
  );
}

const Ligne = ({ nom, children }: { nom: string; children: ReactNode }) => (
  <div className="border-b border-trait py-3 last:border-0">
    <dt className="text-sm text-doux">{nom}</dt>
    <dd className="mt-0.5 font-medium">{children}</dd>
  </div>
);

function SansFicheConcours({ mode }: { mode: Ecole['acces']['mode']['valeur'] }) {
  if (mode === null) return <p><AVerifier /></p>;
  if (mode === 'concours') return <Bientot>{t('Les épreuves et les dates de ce concours restent à vérifier.')}</Bientot>;
  return <p>{t("Pas de concours pour entrer dans cette école, d'après les sources de la fiche.")} {majuscule(t(mode))}.</p>;
}

function OuCEst({ ecole }: { ecole: Ecole }) {
  const position = ecole.coordonnees.valeur;
  const enLigne = useEnLigne();
  const [panne, setPanne] = useState(false);
  const [proche, setProche] = useState(false);
  const cadre = useRef<HTMLDivElement>(null);
  const disponible = enLigne && !panne;

  // Le moteur de carte est lourd : il ne se charge que si l'on descend jusqu'à la carte.
  useEffect(() => {
    if (!cadre.current) return;
    const guetteur = new IntersectionObserver(([e]) => e?.isIntersecting && setProche(true), { rootMargin: '200px' });
    guetteur.observe(cadre.current);
    return () => guetteur.disconnect();
  }, [disponible]);

  // Sans position exacte, Google Maps cherche l'école par son nom.
  const exacte = position && !position.approximative;
  const recherche = exacte ? `${position.lat},${position.lon}` : `${ecole.nom_fr ?? ecole.nom}, ${villes.get(ecole.ville)?.nom}, Maroc`;
  const sansCarte = (
    <p className="flex items-center gap-3 rounded-2xl bg-white p-4 text-doux">
      <WifiOff aria-hidden className="size-5 shrink-0" /> {t("La carte n'est pas disponible pour le moment.")}
    </p>
  );

  return (
    <Section titre={t("Où c'est")}>
      {!position ? (
        <Bientot>{t("La position exacte de l'école reste à vérifier.")}{ecole.coordonnees.note && ` ${ecole.coordonnees.note}`}</Bientot>
      ) : !disponible ? (
        sansCarte
      ) : (
        <Secours secours={sansCarte}>
          <div ref={cadre} role="region" aria-label={t("Carte de l'école")} className="relative z-0 h-60 overflow-hidden rounded-2xl bg-trait">
            {proche && (
              <Suspense fallback={null}>
                <MiniCarte lat={position.lat} lon={position.lon} approximative={position.approximative} couleur={types.get(ecole.type)?.couleur ?? '#3338a8'} enPanne={() => setPanne(true)} />
              </Suspense>
            )}
          </div>
        </Secours>
      )}
      {position?.approximative && (
        <p className="mt-2 text-sm font-medium text-safran-fonce">
          {ecole.coordonnees.note
            ? `${t('Position approximative, adresse exacte à confirmer.')} ${ecole.coordonnees.note}`
            : t('Position approximative : le repère est au centre-ville. Adresse exacte à confirmer.')}
        </p>
      )}
      {exacte && <p className="mt-2 text-sm text-doux">{ecole.coordonnees.note ?? t('Position à vérifier avant de se déplacer.')}</p>}
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(recherche)}`}
        target="_blank"
        rel="noreferrer"
        className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-majorelle px-5 font-semibold text-white"
      >
        <Navigation aria-hidden className="size-5" /> {exacte ? t('Ouvrir dans Google Maps') : t('Chercher dans Google Maps')}
      </a>
      {position && (
        <Link to={`/carte?ecole=${ecole.id}`} className="mt-1 flex min-h-11 items-center justify-center gap-2 font-medium text-majorelle">
          <MapPin aria-hidden className="size-5" /> {t('Voir sur la carte des écoles')}
        </Link>
      )}
    </Section>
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
