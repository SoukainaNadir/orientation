import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Chemins relatifs : la même construction sert à GitHub Pages et, plus tard, à Capacitor.
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Mon Orientation',
        short_name: 'Orientation',
        description: 'Domaines, métiers, écoles et concours après le bac au Maroc.',
        lang: 'fr',
        display: 'standalone',
        start_url: './',
        scope: './',
        theme_color: '#3338a8',
        background_color: '#f6f7fc',
        icons: [
          { src: 'icones/icone-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icones/icone-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icones/icone-masque-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,webp,woff2}'],
        // Le moteur de carte (1,5 Mo) ne sert qu'avec une connexion : il n'est pas téléchargé à l'installation.
        globIgnores: ['**/maplibre-*', '**/MoteurCarte-*'],
        runtimeCaching: [
          {
            urlPattern: ({ sameOrigin, url }) => sameOrigin && /\/assets\/(maplibre|MoteurCarte)-/.test(url.pathname),
            handler: 'CacheFirst',
            options: { cacheName: 'moteur-carte', expiration: { maxEntries: 8 } },
          },
        ],
      },
    }),
  ],
});
