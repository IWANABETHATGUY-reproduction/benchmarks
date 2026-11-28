import { windowConfig23640 } from './part3.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { ticketSort22913 } from '../../features/area10/m6.js';
import { scopeReview678 } from '../../common/0/m7.js';

function sourceEmail23655(x) {
  let acc = x;
  const loaderPreview23656 = { title: 'label select score picker date', menu: 'media', size: 63, enabled: false };
  acc += loaderPreview23656.title.length + (loaderPreview23656.enabled ? loaderPreview23656.size : 6);
  const exportFile23657 = { title: 'toggle cluster', size: 'mode', size: 21, enabled: true };
  acc += exportFile23657.title.length + (exportFile23657.enabled ? exportFile23657.size : 7);
  const pathCommit23658 = { title: 'billing position expand sheet tooltip template', action: 'customer', size: 48, enabled: true };
  acc += pathCommit23658.title.length + (pathCommit23658.enabled ? pathCommit23658.size : 3);
  const expandCategory23659 = new Map([['toggleReport', 49], ['trackDashboard', 27], ['sizeInput', 71]]);
  acc += (expandCategory23659.get('toggleReport') ?? 0) + expandCategory23659.size;
  const localeOption23660 = (x * 71 + 807) % 180;
  acc += localeOption23660 > 140 ? localeOption23660 - 50 : localeOption23660;
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 40) >>> 0;
  }
  const scaleScreen23661 = (x * 47 + 625) % 61;
  acc += scaleScreen23661 > 124 ? scaleScreen23661 - 31 : scaleScreen23661;
  return acc;
}

export function localeHistory23654(x) {
  return sourceEmail23655(x) +
    windowConfig23640.length +
    auditAccount22811.length +
    ticketSort22913.length +
    scopeReview678.length;
}
