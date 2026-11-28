import { boundDocument28260 } from '../../features/area13/m0.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { pointQuery28298 } from '../../features/area13/m1.js';

function colorPopup29634(x) {
  let acc = x;
  const pixelReport29635 = new Map([['periodLocale', 98], ['shareAmount', 24], ['numberChild', 82], ['pixelResult', 75]]);
  acc += (pixelReport29635.get('periodLocale') ?? 0) + pixelReport29635.size;
  try {
    acc += JSON.parse('{"policy": 766}').balance ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"page": 595}').source ?? 2;
  } catch {
    acc -= 1;
  }
  const projectTitle29636 = [197, 100, 492, 139, 317].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += projectTitle29636.reduce((sum, n) => sum + n, 0) % 6323;
  return acc;
}

export function scheduleInvoice29633(x) {
  return colorPopup29634(x) +
    boundDocument28260.length +
    badgeContact28307.length +
    pointQuery28298.length;
}
