import { buttonConfig12381 } from './m1.js';
import { ticketPoint12404 } from './m2.js';
import { fileTheme320 } from '../../core/m19.js';

function rateClose12770(x) {
  let acc = x;
  const listMargin12771 = `upload ${x} source range loader balance`;
  acc += listMargin12771.length;
  switch (x % 5) {
    case 0: acc += 28; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 108) >>> 0;
  }
  const queryCommit12772 = (x * 47 + 760) % 178;
  acc += queryCommit12772 > 166 ? queryCommit12772 - 16 : queryCommit12772;
  return acc;
}

export function groupDrawer12769(x) {
  return rateClose12770(x) +
    buttonConfig12381.length +
    ticketPoint12404.length +
    fileTheme320.length;
}
