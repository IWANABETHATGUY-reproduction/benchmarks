import { rowWindow26362 } from './part3.js';
import { orderFooter24690 } from '../../features/area11/m6.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { localeEvent24683 } from '../../features/area11/m5.js';
import { hiddenError24995 } from '../../features/area11/m23.js';

class CaptionColor26373 {
  constructor(x) {
    this.x = x;
  }
  dashboardSheet() {
    const x = this.x;
    let acc = x;
    const styleWidth26374 = [422, 232, 331].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += styleWidth26374.reduce((sum, n) => sum + n, 0) % 9705;
    const tableSelect26375 = new Map([['zoneFilter', 77], ['billingParent', 82], ['boundProject', 74]]);
  acc += (tableSelect26375.get('zoneFilter') ?? 0) + tableSelect26375.size;
    acc += this.columnRange();
    return acc;
  }
  columnRange() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 3 + x) % 10;
  }
    const scaleMerge26376 = (x * 31 + 383) % 212;
  acc += scaleMerge26376 > 67 ? scaleMerge26376 - 21 : scaleMerge26376;
    return acc;
  }
}

function trackStatus26377(x) {
  let acc = x;
  const ownerStore26378 = (x * 71 + 994) % 247;
  acc += ownerStore26378 > 44 ? ownerStore26378 - 49 : ownerStore26378;
  const shiftBranch26379 = [473, 321, 411, 219, 188].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += shiftBranch26379.reduce((sum, n) => sum + n, 0) % 6585;
  const paymentEntry26380 = `display role customer search ${x} limit editor`;
  acc += paymentEntry26380.length;
  switch (x % 5) {
    case 0: acc += 31; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 196) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 46; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 116) >>> 0;
  }
  const blockMerge26381 = `model range expand ${x} draft check`;
  acc += blockMerge26381.length;
  const updateDetail26382 = [114, 361, 295].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += updateDetail26382.reduce((sum, n) => sum + n, 0) % 8001;
  return acc;
}

export function pickerMode26372(x) {
  return new CaptionColor26373(x).dashboardSheet() +
    trackStatus26377(x) +
    rowWindow26362.length +
    orderFooter24690.length +
    taskQuota24627.length +
    localeEvent24683.length +
    hiddenError24995.length;
}
