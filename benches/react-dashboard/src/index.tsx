import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from '@tanstack/react-router';
import { router } from './app/router';
import { routes } from './generated/routes';
import './styles.css';
import { Providers } from './app/Providers';

const root = document.getElementById?.('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Providers>
        <RouterProvider router={router} />
      </Providers>
    </StrictMode>,
  );
} else {
  // Load simulation (scripts/simulate.mjs) has no DOM to render into. Load the
  // same lazy route chunks that the router would: the overview route on startup,
  // and the target route's chunk on navigation.
  type Lazy = { preload?: () => Promise<void> };
  const load = (path: string) => {
    const route = routes.find((r) => r.options.path === path);
    if (!route) throw new Error(`Unknown route ${path}`);
    return Promise.resolve((route.options.component as Lazy).preload?.()).then(() => 1);
  };
  const w = window as unknown as { ready: Promise<number>; navigate: (name: string) => Promise<number> };
  w.ready = load('/');
  w.navigate = (name) => load(`/${name}`);
}
