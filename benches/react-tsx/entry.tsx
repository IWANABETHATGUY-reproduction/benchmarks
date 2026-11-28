import { createRoot } from 'react-dom/client';
import { Component0 } from './src/c0/c0';

createRoot(document.getElementById('root')!).render(
  <Component0 id="root" depth={0} onSelect={(id: string) => console.log(id)} />
);
