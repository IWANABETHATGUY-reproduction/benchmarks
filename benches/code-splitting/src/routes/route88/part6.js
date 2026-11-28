import { historyPrimary18508 } from './part7.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { timerTab17506 } from '../../features/area7/m1.js';
import { themeAmount17527 } from '../../features/area7/m3.js';
import { metricDomain2236 } from '../../common/2/m112.js';

function cancelTable18524(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 42; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 173) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 10; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 193) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 26;
  }
  const screenSupport18525 = new Map([['zoneFrame', 36], ['sheetLink', 14], ['supportQuery', 47], ['groupPixel', 96]]);
  acc += (screenSupport18525.get('zoneFrame') ?? 0) + screenSupport18525.size;
  try {
    acc += JSON.parse('{"data": 993}').city ?? 6;
  } catch {
    acc -= 1;
  }
  const pendingActive18526 = (x * 34 + 636) % 358;
  acc += pendingActive18526 > 20 ? pendingActive18526 - 14 : pendingActive18526;
  return acc;
}

function parentView18527(x) {
  let acc = x;
  const lookupRange18528 = new Map([['handlePlan', 96], ['detailClose', 12], ['trackCheck', 75]]);
  acc += (lookupRange18528.get('handlePlan') ?? 0) + lookupRange18528.size;
  const marginReview18529 = `invoice draft ${x} window region`;
  acc += marginReview18529.length;
  if (acc > 4264) {
    acc -= 722;
  } else {
    acc += 'height'.length;
  }
  const domainBanner18530 = (x * 35 + 861) % 446;
  acc += domainBanner18530 > 163 ? domainBanner18530 - 47 : domainBanner18530;
  const activeDialog18531 = `event slot calendar chart payment ${x} cancel offset debounce bound review`;
  acc += activeDialog18531.length;
  try {
    acc += JSON.parse('{"error": 920}').screen ?? 2;
  } catch {
    acc -= 1;
  }
  const numberRule18532 = { title: 'folder chart toggle collapse', digest: 'branch', size: 39, enabled: false };
  acc += numberRule18532.title.length + (numberRule18532.enabled ? numberRule18532.size : 8);
  try {
    acc += JSON.parse('{"code": 219}').vendor ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function limitSupport18533(x) {
  let acc = x;
  const cartProject18534 = [23, 488, 350, 487, 221, 22, 428, 306].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += cartProject18534.reduce((sum, n) => sum + n, 0) % 7931;
  return acc;
}

export function focusAddress18523(x) {
  return cancelTable18524(x) +
    parentView18527(x) +
    limitSupport18533(x) +
    historyPrimary18508.length +
    templateRow17466.length +
    timerTab17506.length +
    themeAmount17527.length +
    metricDomain2236.length;
}
