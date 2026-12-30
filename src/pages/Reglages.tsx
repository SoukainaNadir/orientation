import { useState } from 'react';
import { Haut, Section, Titre } from '../composants/base.tsx';
import { changerLangue, langue, t } from '../langue/langue.ts';
import { aujourdhui } from '../modele/catalogue.ts';
import { effacerNotes, exporter, importer, useSuivi } from '../suivi/suivi.ts';

async function sauvegarder() {
  const fichier = new File([exporter()], `mon-orientation-${aujourdhui()}.json`, { type: 'application/json' });
  const url = URL.createObjectURL(fichier);
  const lien = document.createElement('a');
  lien.href = url;
  lien.download = fichier.name;
  lien.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export function Reglages() {
  const [message, setMessage] = useState('');
  const { notes } = useSuivi();
  const [enAttente, setEnAttente] = useState<string | null>(null);

  return (
    <>
      <Haut />
      <Titre sous={t("Ta liste, tes notes, tes cases cochées et tes réponses restent sur ce téléphone. Personne d'autre ne les voit.")}>{t('Réglages')}</Titre>
      <Section titre={t('Langue')}>
        <div className="grid grid-cols-2 gap-1 rounded-full bg-majorelle-clair p-1">
          {([['fr', 'Français'], ['ar', 'العربية']] as const).map(([l, nom]) => (
            <button
              key={l}
              type="button"
              lang={l}
              aria-pressed={langue === l}
              onClick={() => langue !== l && changerLangue(l)}
              className="min-h-11 rounded-full font-medium aria-pressed:bg-white aria-pressed:text-majorelle"
            >
              {nom}
            </button>
          ))}
        </div>
      </Section>
      <Section titre={t('Sauvegarder')}>
        <p>{t('Garde une copie dans un fichier. Elle permet de tout retrouver si tu changes de téléphone.')}</p>
        <button type="button" onClick={sauvegarder} className="mt-4 min-h-12 rounded-full bg-majorelle px-6 font-semibold text-white">
          {t('Télécharger ma sauvegarde')}
        </button>
      </Section>
      <Section titre={t('Restaurer')}>
        <p>{t('Le fichier remplacera ce qui est enregistré sur ce téléphone.')}</p>
        <label className="mt-4 inline-flex min-h-12 items-center rounded-full border-2 border-majorelle px-6 font-semibold text-majorelle focus-within:outline-3 focus-within:outline-safran">
          {t('Choisir un fichier')}
          <input
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={async (e) => {
              const champ = e.target;
              const fichier = champ.files?.[0];
              setMessage('');
              if (fichier) setEnAttente(await fichier.text());
              champ.value = '';
            }}
          />
        </label>
        {enAttente !== null && (
          <div className="mt-4 rounded-2xl bg-white p-4">
            <p className="font-medium">{t('Remplacer la liste, les notes, les cases et les réponses actuelles ?')}</p>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setMessage(importer(enAttente) ? t('Ta sauvegarde est restaurée.') : t("Ce fichier n'est pas une sauvegarde de Mon Orientation. Rien n'a changé."));
                  setEnAttente(null);
                }}
                className="min-h-11 rounded-full bg-majorelle px-5 font-semibold text-white"
              >
                {t('Remplacer')}
              </button>
              <button type="button" onClick={() => setEnAttente(null)} className="min-h-11 px-3 font-medium">{t('Annuler')}</button>
            </div>
          </div>
        )}
        <p role="status" className="mt-4 font-medium">{message}</p>
      </Section>
      <Section titre={t('Notes du calculateur')}>
        {notes.regional === null && notes.national === null ? (
          <p>{t('Aucune note enregistrée.')}</p>
        ) : (
          <>
            <p>{t('Tes notes sont enregistrées sur ce téléphone seulement.')}</p>
            <button type="button" onClick={effacerNotes} className="mt-4 min-h-12 rounded-full border-2 border-majorelle px-6 font-semibold text-majorelle">
              {t('Effacer mes notes')}
            </button>
          </>
        )}
      </Section>
      <Section titre={t("Installer l'application")}>
        <p>{t("Sur Android, ouvre le menu de Chrome puis « Installer l'application ». Sur iPhone, ouvre le menu Partager de Safari puis « Sur l'écran d'accueil ».")}</p>
      </Section>
    </>
  );
}
