import { valueHidden16806 } from './part4.js';
import { clientThread15922 } from '../../features/area6/m17.js';
import { dialogTheme15775 } from '../../features/area6/m6.js';
import { menuSpan16131 } from '../../features/area6/m32.js';

function amountVendor16812(x) {
  let acc = x;
  const clusterFrame16813 = new Map([['addressBorder', 60], ['primaryMode', 76]]);
  acc += (clusterFrame16813.get('addressBorder') ?? 0) + clusterFrame16813.size;
  const policyDisplay16814 = (x * 18 + 785) % 21;
  acc += policyDisplay16814 > 138 ? policyDisplay16814 - 50 : policyDisplay16814;
  switch (x % 5) {
    case 0: acc += 10; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 38) >>> 0;
  }
  const imageOption16815 = { title: 'issue edge', debounce: 'edge', size: 61, enabled: true };
  acc += imageOption16815.title.length + (imageOption16815.enabled ? imageOption16815.size : 3);
  const projectPixel16816 = { title: 'pending record total profile', report: 'dialog', size: 51, enabled: true };
  acc += projectPixel16816.title.length + (projectPixel16816.enabled ? projectPixel16816.size : 3);
  return acc;
}

function colorRate16817(x) {
  let acc = x;
  const closeColumn16818 = [432, 50, 148, 26, 284, 377, 298, 363].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += closeColumn16818.reduce((sum, n) => sum + n, 0) % 4785;
  for (let i = 0; i < 3; i++) {
    acc += (i * 4 + x) % 14;
  }
  const titleTooltip16819 = (x * 24 + 426) % 345;
  acc += titleTooltip16819 > 199 ? titleTooltip16819 - 21 : titleTooltip16819;
  const pickerShadow16820 = `point commit icon ${x} merge`;
  acc += pickerShadow16820.length;
  return acc;
}

export function featureGroup16811(x) {
  return amountVendor16812(x) +
    colorRate16817(x) +
    valueHidden16806.length +
    clientThread15922.length +
    dialogTheme15775.length +
    menuSpan16131.length;
}
