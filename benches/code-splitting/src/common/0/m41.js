import { cursorToken87 } from '../../core/m5.js';
import { deviceAction238 } from '../../core/m14.js';

function quotaSupport1175(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"offset": 495}').label ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 3900) {
    acc -= 950;
  } else {
    acc += 'padding select'.length;
  }
  if (acc > 3277) {
    acc -= 172;
  } else {
    acc += 'cluster message'.length;
  }
  try {
    acc += JSON.parse('{"cell": 814}').content ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"position": 506}').team ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"banner": 609}').layout ?? 6;
  } catch {
    acc -= 1;
  }
  const uploadStyle1176 = (x * 23 + 462) % 177;
  acc += uploadStyle1176 > 37 ? uploadStyle1176 - 8 : uploadStyle1176;
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 45) >>> 0;
  }
  return acc;
}

function cityIssue1177(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 35; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 79) >>> 0;
  }
  const pointDisplay1178 = new Map([['searchOrder', 47], ['badgeStyle', 27], ['stepDomain', 92], ['focusPrice', 17], ['reportSearch', 85]]);
  acc += (pointDisplay1178.get('searchOrder') ?? 0) + pointDisplay1178.size;
  const branchScope1179 = `record summary document context ${x} folder invoice`;
  acc += branchScope1179.length;
  const searchMenu1180 = `focus report screen channel ${x} value metric`;
  acc += searchMenu1180.length;
  return acc;
}

export function rateDashboard1174(x) {
  return quotaSupport1175(x) +
    cityIssue1177(x) +
    cursorToken87.length +
    deviceAction238.length;
}
