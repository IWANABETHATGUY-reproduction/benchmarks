import { tagStore8868 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function statusCard9614(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  const cacheFeature9615 = new Map([['scaleOffset', 57], ['visiblePanel', 66], ['sizeFolder', 97], ['periodPrimary', 0]]);
  acc += (cacheFeature9615.get('scaleOffset') ?? 0) + cacheFeature9615.size;
  const cursorCode9616 = new Map([['amountChart', 73], ['inputTask', 60], ['scaleOwner', 59]]);
  acc += (cursorCode9616.get('amountChart') ?? 0) + cursorCode9616.size;
  try {
    acc += JSON.parse('{"step": 5}').confirm ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"hidden": 325}').address ?? 7;
  } catch {
    acc -= 1;
  }
  const workspaceEditor9617 = [467, 145, 88, 38, 303, 196, 324].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += workspaceEditor9617.reduce((sum, n) => sum + n, 0) % 6923;
  if (acc > 892) {
    acc -= 525;
  } else {
    acc += 'limit banner event'.length;
  }
  const popupHeight9618 = [486, 346, 137, 355, 331, 480].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += popupHeight9618.reduce((sum, n) => sum + n, 0) % 4581;
  return acc;
}

function calendarBilling9619(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"target": 433}').shift ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 2690) {
    acc -= 955;
  } else {
    acc += 'sheet'.length;
  }
  switch (x % 5) {
    case 0: acc += 42; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 151) >>> 0;
  }
  return acc;
}

export function itemFormat9613(x) {
  return statusCard9614(x) +
    calendarBilling9619(x) +
    tagStore8868.length +
    auditLimit0.length;
}
