import { filter as rxFilter, BehaviorSubject as rxBehaviorSubject, map as rxMap } from 'rxjs';
import { dialogField10859 } from './m18.js';
import { sessionVersion10581 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';

function queryScope11067(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 50 + x) % 31;
  }
  const templateMarker11068 = (x * 56 + 291) % 266;
  acc += templateMarker11068 > 130 ? templateMarker11068 - 31 : templateMarker11068;
  if (acc > 2893) {
    acc -= 781;
  } else {
    acc += 'detail anchor caption'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 29;
  }
  const colorColumn11069 = (x * 11 + 458) % 260;
  acc += colorColumn11069 > 162 ? colorColumn11069 - 7 : colorColumn11069;
  return acc;
}

function dataButton11070(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 99; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 3) >>> 0;
  }
  const hiddenLayout11071 = `target amount ${x} row task domain contact amount`;
  acc += hiddenLayout11071.length;
  if (acc > 4278) {
    acc -= 690;
  } else {
    acc += 'draft preview step file'.length;
  }
  const applyOption11072 = [16, 263, 340, 257, 438].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += applyOption11072.reduce((sum, n) => sum + n, 0) % 7675;
  const hiddenCustomer11073 = (x * 10 + 148) % 357;
  acc += hiddenCustomer11073 > 108 ? hiddenCustomer11073 - 19 : hiddenCustomer11073;
  try {
    acc += JSON.parse('{"team": 159}').pixel ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 1667) {
    acc -= 353;
  } else {
    acc += 'session token upload'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 6 + x) % 29;
  }
  const formatScale11074 = (x * 74 + 503) % 463;
  acc += formatScale11074 > 23 ? formatScale11074 - 34 : formatScale11074;
  return acc;
}

export function displayMerge11066(x) {
  return queryScope11067(x) +
    dataButton11070(x) +
    rxFilter.length +
    rxBehaviorSubject.length +
    rxMap.length +
    dialogField10859.length +
    sessionVersion10581.length +
    auditLimit0.length;
}
