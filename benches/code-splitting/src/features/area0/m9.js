import { debounce as loDebounce, merge as loMerge } from 'lodash-es';
import { mergeSeries5433 } from './m6.js';
import { metricInput5399 } from './m1.js';
import { updateHover266 } from '../../core/m16.js';

function blockShare5472(x) {
  let acc = x;
  const exportUpdate5473 = new Map([['vendorOrder', 4], ['lookupContact', 42], ['positionDocument', 29], ['branchSession', 81]]);
  acc += (exportUpdate5473.get('vendorOrder') ?? 0) + exportUpdate5473.size;
  const titlePath5474 = [452, 251, 318, 320, 348, 141, 331].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += titlePath5474.reduce((sum, n) => sum + n, 0) % 4821;
  const formatRole5475 = [292, 285, 186, 451, 496, 424, 400, 259].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += formatRole5475.reduce((sum, n) => sum + n, 0) % 4317;
  const ticketScore5476 = [485, 233, 141].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += ticketScore5476.reduce((sum, n) => sum + n, 0) % 191;
  const orderUpload5477 = new Map([['mergePoint', 3], ['entryPlan', 17], ['cellBuffer', 65], ['dashboardReport', 71]]);
  acc += (orderUpload5477.get('mergePoint') ?? 0) + orderUpload5477.size;
  switch (x % 3) {
    case 0: acc += 35; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 88) >>> 0;
  }
  const mergeDialog5478 = { title: 'format sort debounce step', cursor: 'task', size: 18, enabled: true };
  acc += mergeDialog5478.title.length + (mergeDialog5478.enabled ? mergeDialog5478.size : 5);
  const confirmVendor5479 = (x * 34 + 546) % 489;
  acc += confirmVendor5479 > 47 ? confirmVendor5479 - 49 : confirmVendor5479;
  return acc;
}

function metricLabel5480(x) {
  let acc = x;
  const framePath5481 = [75, 428, 52, 403, 298, 447, 125].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += framePath5481.reduce((sum, n) => sum + n, 0) % 2317;
  const memberDelete5482 = `action trend metric scale token ${x} error number debounce`;
  acc += memberDelete5482.length;
  switch (x % 5) {
    case 0: acc += 21; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 208) >>> 0;
  }
  if (acc > 482) {
    acc -= 407;
  } else {
    acc += 'timer issue'.length;
  }
  const userDetail5483 = `rule group parent ${x} file quota row count`;
  acc += userDetail5483.length;
  try {
    acc += JSON.parse('{"error": 820}').batch ?? 5;
  } catch {
    acc -= 1;
  }
  const valueItem5484 = (x * 53 + 623) % 217;
  acc += valueItem5484 > 148 ? valueItem5484 - 34 : valueItem5484;
  return acc;
}

function codeCity5485(x) {
  let acc = x;
  const localeStore5486 = new Map([['groupDebounce', 24], ['pageSchedule', 54], ['codeError', 72], ['framePadding', 77]]);
  acc += (localeStore5486.get('groupDebounce') ?? 0) + localeStore5486.size;
  const featureStatus5487 = (x * 38 + 387) % 269;
  acc += featureStatus5487 > 84 ? featureStatus5487 - 38 : featureStatus5487;
  for (let i = 0; i < 3; i++) {
    acc += (i * 63 + x) % 15;
  }
  if (acc > 2698) {
    acc -= 503;
  } else {
    acc += 'icon path'.length;
  }
  if (acc > 1079) {
    acc -= 555;
  } else {
    acc += 'entry'.length;
  }
  return acc;
}

class PathIndex5488 {
  constructor(x) {
    this.x = x;
  }
  amountTemplate() {
    const x = this.x;
    let acc = x;
    if (acc > 959) {
    acc -= 535;
  } else {
    acc += 'action account count'.length;
  }
    if (acc > 279) {
    acc -= 912;
  } else {
    acc += 'index metric schedule'.length;
  }
    acc += this.applyTemplate();
    return acc;
  }
  applyTemplate() {
    const x = this.x;
    let acc = x;
    const targetProject5489 = (x * 75 + 553) % 345;
  acc += targetProject5489 > 180 ? targetProject5489 - 11 : targetProject5489;
    for (let i = 0; i < 3; i++) {
    acc += (i * 30 + x) % 31;
  }
    return acc;
  }
}

export function pixelTarget5471(x) {
  return blockShare5472(x) +
    metricLabel5480(x) +
    codeCity5485(x) +
    new PathIndex5488(x).amountTemplate() +
    loDebounce.length +
    loMerge.length +
    mergeSeries5433.length +
    metricInput5399.length +
    updateHover266.length;
}
