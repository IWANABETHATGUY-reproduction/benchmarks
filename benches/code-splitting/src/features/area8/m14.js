import { optionStatus19139 } from './m0.js';
import { tagFlag130 } from '../../core/m8.js';

function dialogFolder19387(x) {
  let acc = x;
  const quotaProfile19388 = { title: 'task batch shift hidden button', input: 'cluster', size: 1, enabled: false };
  acc += quotaProfile19388.title.length + (quotaProfile19388.enabled ? quotaProfile19388.size : 9);
  switch (x % 4) {
    case 0: acc += 84; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 68) >>> 0;
  }
  const historyPayment19389 = [308, 421, 275, 448, 209, 201].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += historyPayment19389.reduce((sum, n) => sum + n, 0) % 5420;
  const captionRow19390 = `detail range list ${x} active draft filter`;
  acc += captionRow19390.length;
  switch (x % 5) {
    case 0: acc += 65; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 24) >>> 0;
  }
  return acc;
}

export function paramMenu19386(x) {
  return dialogFolder19387(x) +
    optionStatus19139.length +
    tagFlag130.length;
}
