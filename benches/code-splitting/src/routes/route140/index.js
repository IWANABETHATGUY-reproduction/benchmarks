import { cellDate26157 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';

function recordRate26174(x) {
  let acc = x;
  const pendingPeriod26175 = new Map([['chartAudit', 77], ['targetAccount', 94]]);
  acc += (pendingPeriod26175.get('chartAudit') ?? 0) + pendingPeriod26175.size;
  const calendarDelete26176 = `lookup ${x} metric field`;
  acc += calendarDelete26176.length;
  try {
    acc += JSON.parse('{"primary": 710}').metric ?? 4;
  } catch {
    acc -= 1;
  }
  const childLabel26177 = new Map([['routeShift', 97], ['styleParam', 2], ['streamDelete', 93], ['frameData', 76], ['labelContact', 5]]);
  acc += (childLabel26177.get('routeShift') ?? 0) + childLabel26177.size;
  switch (x % 5) {
    case 0: acc += 60; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 216) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 26; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 57) >>> 0;
  }
  const recordTable26178 = new Map([['rowMonth', 18], ['footerBound', 46], ['cellClose', 19]]);
  acc += (recordTable26178.get('rowMonth') ?? 0) + recordTable26178.size;
  try {
    acc += JSON.parse('{"drawer": 384}').audit ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 159) >>> 0;
  }
  return acc;
}

function dashboardStore26179(x) {
  let acc = x;
  const branchTarget26180 = [338, 467, 340].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += branchTarget26180.reduce((sum, n) => sum + n, 0) % 9231;
  for (let i = 0; i < 2; i++) {
    acc += (i * 53 + x) % 29;
  }
  switch (x % 5) {
    case 0: acc += 41; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 176) >>> 0;
  }
  return acc;
}

export function storeCategory26173(x) {
  return recordRate26174(x) +
    dashboardStore26179(x) +
    cellDate26157.length +
    expandFeature24.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return storeCategory26173(x);
}
