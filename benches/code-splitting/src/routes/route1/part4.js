import { paddingVendor6158 } from './part5.js';
import { deltaQueue5425 } from '../../features/area0/m5.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { badgeMerge5490 } from '../../features/area0/m10.js';
import { profileChart5404 } from '../../features/area0/m2.js';
import { cursorToken87 } from '../../core/m5.js';

function activeCity6175(x) {
  let acc = x;
  const routeTheme6176 = new Map([['widthConfig', 52], ['badgeDelta', 19], ['rangeReview', 4], ['pickerPopup', 12], ['uploadCommit', 17]]);
  acc += (routeTheme6176.get('widthConfig') ?? 0) + routeTheme6176.size;
  const tooltipProgress6177 = { title: 'quota draft invoice mode dashboard token', tooltip: 'track', size: 42, enabled: false };
  acc += tooltipProgress6177.title.length + (tooltipProgress6177.enabled ? tooltipProgress6177.size : 9);
  const positionPoint6178 = (x * 42 + 78) % 16;
  acc += positionPoint6178 > 171 ? positionPoint6178 - 20 : positionPoint6178;
  return acc;
}

function slotSupport6179(x) {
  let acc = x;
  const tagSlot6180 = [490, 21, 116].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += tagSlot6180.reduce((sum, n) => sum + n, 0) % 5333;
  switch (x % 5) {
    case 0: acc += 62; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 249) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 49; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 80) >>> 0;
  }
  return acc;
}

function uploadContent6181(x) {
  let acc = x;
  const batchMessage6182 = { title: 'bound menu queue', quota: 'cluster', size: 18, enabled: true };
  acc += batchMessage6182.title.length + (batchMessage6182.enabled ? batchMessage6182.size : 7);
  if (acc > 2415) {
    acc -= 993;
  } else {
    acc += 'expand focus footer'.length;
  }
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 64) >>> 0;
  }
  const shadowLabel6183 = new Map([['tabDelta', 56], ['rowEdge', 6], ['digestSupport', 21]]);
  acc += (shadowLabel6183.get('tabDelta') ?? 0) + shadowLabel6183.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 22;
  }
  return acc;
}

export function formatWindow6174(x) {
  return activeCity6175(x) +
    slotSupport6179(x) +
    uploadContent6181(x) +
    paddingVendor6158.length +
    deltaQueue5425.length +
    featureHistory5386.length +
    badgeMerge5490.length +
    profileChart5404.length +
    cursorToken87.length;
}
