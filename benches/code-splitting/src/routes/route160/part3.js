import { errorChart29156 } from './part4.js';
import { cityRegion28360 } from '../../features/area13/m6.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { boundDocument28260 } from '../../features/area13/m0.js';

function iconSeries29198(x) {
  let acc = x;
  const exportTemplate29199 = { title: 'scale table margin folder', marker: 'check', size: 30, enabled: true };
  acc += exportTemplate29199.title.length + (exportTemplate29199.enabled ? exportTemplate29199.size : 4);
  switch (x % 4) {
    case 0: acc += 35; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 94) >>> 0;
  }
  return acc;
}

export function exportHandle29197(x) {
  return iconSeries29198(x) +
    errorChart29156.length +
    cityRegion28360.length +
    badgeContact28307.length +
    boundDocument28260.length;
}
