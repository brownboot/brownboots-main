import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import ClientApp from './App.client.tsx';
import { preloadRoute } from './routePreload';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <HelmetProvider>
      <ClientApp />
    </HelmetProvider>
  </StrictMode>
);

async function start() {
  if (root.hasChildNodes()) {
    await preloadRoute(window.location.pathname);
    hydrateRoot(root, app);
    return;
  }

  createRoot(root).render(app);
}

void start();
