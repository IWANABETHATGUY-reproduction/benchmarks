import { scaleTemplate10424 } from './part1.js';
import { collapseToggle9460 } from '../../features/area2/m25.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { orderIndex8939 } from '../../features/area2/m3.js';
import { markerSpan9564 } from '../../features/area2/m29.js';

function displaySource10442(x) {
  let acc = x;
  if (acc > 3702) {
    acc -= 288;
  } else {
    acc += 'model active'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 30;
  }
  switch (x % 5) {
    case 0: acc += 62; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 182) >>> 0;
  }
  const searchBilling10443 = (x * 41 + 988) % 322;
  acc += searchBilling10443 > 139 ? searchBilling10443 - 12 : searchBilling10443;
  return acc;
}

function summaryLoader10444(x) {
  let acc = x;
  const modeMonth10445 = [86, 331, 283, 71].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += modeMonth10445.reduce((sum, n) => sum + n, 0) % 1648;
  switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 31) >>> 0;
  }
  const closeReport10446 = (x * 14 + 819) % 257;
  acc += closeReport10446 > 34 ? closeReport10446 - 28 : closeReport10446;
  if (acc > 447) {
    acc -= 988;
  } else {
    acc += 'sort cancel pixel role'.length;
  }
  return acc;
}

export function slotSession10441(x) {
  return displaySource10442(x) +
    summaryLoader10444(x) +
    scaleTemplate10424.length +
    collapseToggle9460.length +
    displayBound8902.length +
    orderIndex8939.length +
    markerSpan9564.length;
}
