import { featureHistory5386 } from './m0.js';
import { expandFeature24 } from '../../core/m2.js';

function orderRow5416(x) {
  let acc = x;
  const pendingHistory5417 = [260, 407, 432, 241, 123, 442, 205].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += pendingHistory5417.reduce((sum, n) => sum + n, 0) % 6321;
  switch (x % 5) {
    case 0: acc += 33; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 161) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 57 + x) % 11;
  }
  const draftCalendar5418 = (x * 20 + 342) % 213;
  acc += draftCalendar5418 > 15 ? draftCalendar5418 - 18 : draftCalendar5418;
  return acc;
}

export function invoiceCity5415(x) {
  return orderRow5416(x) +
    featureHistory5386.length +
    expandFeature24.length;
}
