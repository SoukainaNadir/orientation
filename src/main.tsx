import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import { registerSW } from 'virtual:pwa-register';
import { App } from './App.tsx';
import { preparerPage } from './langue/langue.ts';
import './style.css';

preparerPage();
registerSW({ immediate: true });

createRoot(document.getElementById('racine')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
