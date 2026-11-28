import { dialogImage22491 } from './part5.js';
import { statusLabel21277 } from '../../features/area9/m2.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { pickerColor21299 } from '../../features/area9/m3.js';

function sheetParam22508(x) {
  let acc = x;
  const blockVersion22509 = `cancel ${x} support`;
  acc += blockVersion22509.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 16 + x) % 15;
  }
  const messageMember22510 = `target role ${x} shift folder`;
  acc += messageMember22510.length;
  return acc;
}

function loaderSearch22511(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 33 + x) % 14;
  }
  const confirmPage22512 = [280, 411, 500].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += confirmPage22512.reduce((sum, n) => sum + n, 0) % 4804;
  const bannerShadow22513 = `zone index thread active ${x} button toggle result vendor target`;
  acc += bannerShadow22513.length;
  switch (x % 3) {
    case 0: acc += 66; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 5) >>> 0;
  }
  const formatFile22514 = `month billing expand ${x} tag detail primary icon member`;
  acc += formatFile22514.length;
  return acc;
}

export function offsetButton22507(x) {
  return sheetParam22508(x) +
    loaderSearch22511(x) +
    dialogImage22491.length +
    statusLabel21277.length +
    domainBadge21248.length +
    pickerColor21299.length;
}
