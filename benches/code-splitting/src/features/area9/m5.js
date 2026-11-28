import { domainBadge21248 } from './m0.js';
import { categoryHeight21263 } from './m1.js';
import { markerTeam505 } from '../../core/m32.js';
import { cartCategory631 } from '../../common/0/m0.js';

function applyPixel21314(x) {
  let acc = x;
  if (acc > 4879) {
    acc -= 713;
  } else {
    acc += 'path'.length;
  }
  switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 61) >>> 0;
  }
  const priceConfirm21315 = [10, 143, 342, 357].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += priceConfirm21315.reduce((sum, n) => sum + n, 0) % 1311;
  return acc;
}

function cardItem21316(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 55; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 140) >>> 0;
  }
  return acc;
}

export function policyCard21313(x) {
  return applyPixel21314(x) +
    cardItem21316(x) +
    domainBadge21248.length +
    categoryHeight21263.length +
    markerTeam505.length +
    cartCategory631.length;
}
