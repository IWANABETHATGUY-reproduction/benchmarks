import { auditAccount22811 } from './m0.js';
import { commitDelta22870 } from './m5.js';
import { expandFeature24 } from '../../core/m2.js';

function addressTheme22985(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 107) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 93; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 20) >>> 0;
  }
  const frameFormat22986 = (x * 90 + 939) % 285;
  acc += frameFormat22986 > 108 ? frameFormat22986 - 13 : frameFormat22986;
  return acc;
}

function billingFeature22987(x) {
  let acc = x;
  const detailVersion22988 = new Map([['badgeOption', 64], ['tagCollapse', 38], ['bannerAction', 88], ['marginProgress', 57]]);
  acc += (detailVersion22988.get('badgeOption') ?? 0) + detailVersion22988.size;
  return acc;
}

export function imageDebounce22984(x) {
  return addressTheme22985(x) +
    billingFeature22987(x) +
    auditAccount22811.length +
    commitDelta22870.length +
    expandFeature24.length;
}
