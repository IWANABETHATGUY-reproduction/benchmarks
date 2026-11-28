import { modeTooltip27639 } from './part1.js';
import { scopeTag26799 } from '../../features/area12/m23.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { trendFilter26856 } from '../../features/area12/m26.js';
import { detailCursor762 } from '../../common/0/m12.js';

function footerScreen27649(x) {
  let acc = x;
  const headerLocale27650 = { title: 'task param contact rate', order: 'loader', size: 17, enabled: true };
  acc += headerLocale27650.title.length + (headerLocale27650.enabled ? headerLocale27650.size : 6);
  const heightTask27651 = [449, 209, 400, 76, 6, 241].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += heightTask27651.reduce((sum, n) => sum + n, 0) % 4145;
  try {
    acc += JSON.parse('{"date": 589}').preview ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"role": 392}').group ?? 3;
  } catch {
    acc -= 1;
  }
  const commitSheet27652 = { title: 'model size draft source', editor: 'domain', size: 58, enabled: false };
  acc += commitSheet27652.title.length + (commitSheet27652.enabled ? commitSheet27652.size : 1);
  return acc;
}

export function reviewFocus27648(x) {
  return footerScreen27649(x) +
    modeTooltip27639.length +
    scopeTag26799.length +
    headerQuery26418.length +
    trendFilter26856.length +
    detailCursor762.length;
}
