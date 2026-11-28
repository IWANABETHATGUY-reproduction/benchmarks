import { sourceExport31159 } from './part1.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { filterChart29888 } from '../../features/area14/m1.js';

function uploadContact31198(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 76 + x) % 30;
  }
  const offsetTicket31199 = `data total count result ${x} count handle owner`;
  acc += offsetTicket31199.length;
  if (acc > 3319) {
    acc -= 410;
  } else {
    acc += 'payment city'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 27 + x) % 20;
  }
  switch (x % 5) {
    case 0: acc += 56; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 211) >>> 0;
  }
  try {
    acc += JSON.parse('{"title": 629}').tooltip ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 59; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  const scopeContent31200 = `scope detail primary image balance ${x} address marker filter button`;
  acc += scopeContent31200.length;
  return acc;
}

export function auditTotal31197(x) {
  return uploadContact31198(x) +
    sourceExport31159.length +
    dialogTooltip29882.length +
    filterChart29888.length;
}
