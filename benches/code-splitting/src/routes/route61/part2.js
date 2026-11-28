import { cacheDebounce14709 } from './part3.js';
import { pointOption14126 } from '../../features/area5/m7.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { previewAccount14298 } from '../../features/area5/m24.js';

function scoreCollapse14724(x) {
  let acc = x;
  const actionHeight14725 = { title: 'file lookup', value: 'route', size: 3, enabled: true };
  acc += actionHeight14725.title.length + (actionHeight14725.enabled ? actionHeight14725.size : 5);
  const offsetFlag14726 = new Map([['queueContent', 69], ['tabAccount', 3], ['supportAccount', 81], ['reportSize', 91]]);
  acc += (offsetFlag14726.get('queueContent') ?? 0) + offsetFlag14726.size;
  const closePlan14727 = { title: 'file action badge parent query mode', table: 'scope', size: 22, enabled: false };
  acc += closePlan14727.title.length + (closePlan14727.enabled ? closePlan14727.size : 2);
  const localeMessage14728 = [95, 428, 388, 144, 261].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += localeMessage14728.reduce((sum, n) => sum + n, 0) % 2353;
  return acc;
}

export function offsetMedia14723(x) {
  return scoreCollapse14724(x) +
    cacheDebounce14709.length +
    pointOption14126.length +
    toggleStep14000.length +
    previewAccount14298.length;
}
