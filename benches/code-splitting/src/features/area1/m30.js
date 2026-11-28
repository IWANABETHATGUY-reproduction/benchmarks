import { layoutProject7483 } from './m11.js';
import { markerTeam505 } from '../../core/m32.js';
import { drawerMargin665 } from '../../common/0/m5.js';

function rowDevice7798(x) {
  let acc = x;
  const batchTable7799 = `primary size support ${x} link select owner`;
  acc += batchTable7799.length;
  const screenPolicy7800 = [430, 15, 101, 419, 160].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += screenPolicy7800.reduce((sum, n) => sum + n, 0) % 756;
  if (acc > 1800) {
    acc -= 965;
  } else {
    acc += 'setting'.length;
  }
  const windowShare7801 = (x * 33 + 110) % 118;
  acc += windowShare7801 > 127 ? windowShare7801 - 3 : windowShare7801;
  return acc;
}

export function auditProfile7797(x) {
  return rowDevice7798(x) +
    layoutProject7483.length +
    markerTeam505.length +
    drawerMargin665.length;
}
