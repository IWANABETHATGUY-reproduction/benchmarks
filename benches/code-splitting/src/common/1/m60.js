import { eventLookup291 } from '../../core/m17.js';
import { screenAnchor645 } from '../0/m2.js';

function zoneQueue1449(x) {
  let acc = x;
  const fileVersion1450 = { title: 'comment button data thread result', scale: 'balance', size: 39, enabled: false };
  acc += fileVersion1450.title.length + (fileVersion1450.enabled ? fileVersion1450.size : 4);
  const flagTable1451 = [407, 90, 16].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += flagTable1451.reduce((sum, n) => sum + n, 0) % 7109;
  const fileToggle1452 = (x * 64 + 590) % 92;
  acc += fileToggle1452 > 63 ? fileToggle1452 - 37 : fileToggle1452;
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 16;
  }
  return acc;
}

export function confirmImage1448(x) {
  return zoneQueue1449(x) +
    eventLookup291.length +
    screenAnchor645.length;
}
