import { useState } from 'react';
import { Retour, Section, Titre } from '../composants/base.tsx';
import { aujourdhui } from '../modele/catalogue.ts';
import { exporter, importer } from '../suivi/suivi.ts';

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
  const [enAttente, setEnAttente] = useState<string | null>(null);

  return (
    <>
      <div className="bg-majorelle px-5 py-1 text-white"><Retour /></div>
      <Titre sous="Ta liste, tes notes, tes cases cochées et tes réponses restent sur ce téléphone. Personne d'autre ne les voit.">Réglages</Titre>
      <Section titre="Sauvegarder">
        <p>Garde une copie dans un fichier. Elle permet de tout retrouver si tu changes de téléphone.</p>
        <button type="button" onClick={sauvegarder} className="mt-4 min-h-12 rounded-full bg-majorelle px-6 font-semibold text-white">
          Télécharger ma sauvegarde
        </button>
      </Section>
      <Section titre="Restaurer">
        <p>Le fichier remplacera ce qui est enregistré sur ce téléphone.</p>
        <label className="mt-4 inline-flex min-h-12 items-center rounded-full border-2 border-majorelle px-6 font-semibold text-majorelle focus-within:outline-3 focus-within:outline-safran">
          Choisir un fichier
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
            <p className="font-medium">Remplacer la liste, les notes, les cases et les réponses actuelles ?</p>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setMessage(importer(enAttente) ? 'Ta sauvegarde est restaurée.' : "Ce fichier n'est pas une sauvegarde de Mon Orientation. Rien n'a changé.");
                  setEnAttente(null);
                }}
                className="min-h-11 rounded-full bg-majorelle px-5 font-semibold text-white"
              >
                Remplacer
              </button>
              <button type="button" onClick={() => setEnAttente(null)} className="min-h-11 px-3 font-medium">Annuler</button>
            </div>
          </div>
        )}
        <p role="status" className="mt-4 font-medium">{message}</p>
      </Section>
      <Section titre="Installer l'application">
        <p>Sur Android, ouvre le menu de Chrome puis « Installer l'application ». Sur iPhone, ouvre le menu Partager de Safari puis « Sur l'écran d'accueil ».</p>
      </Section>
    </>
  );
}
