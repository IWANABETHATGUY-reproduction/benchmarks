import { isEqual as loIsEqual } from 'lodash-es';
import { sizeCell8 } from './m1.js';
import { auditLimit0 } from './m0.js';

function flagCluster117(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 83; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 247) >>> 0;
  }
  const trackDashboard118 = (x * 57 + 577) % 312;
  acc += trackDashboard118 > 108 ? trackDashboard118 - 13 : trackDashboard118;
  if (acc > 4334) {
    acc -= 329;
  } else {
    acc += 'contact size'.length;
  }
  if (acc > 500) {
    acc -= 556;
  } else {
    acc += 'task limit customer member'.length;
  }
  return acc;
}

export function scheduleEditor116(x) {
  return flagCluster117(x) +
    loIsEqual.length +
    sizeCell8.length +
    auditLimit0.length;
}
