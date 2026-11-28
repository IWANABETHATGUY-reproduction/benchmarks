import { categoryHeight21263 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { pageDetail1372 } from '../../common/1/m57.js';

function requestActive21577(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"sample": 873}').marker ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 11;
  }
  switch (x % 3) {
    case 0: acc += 30; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 79) >>> 0;
  }
  const queueRange21578 = `visible tooltip visible value tag ${x} image param`;
  acc += queueRange21578.length;
  if (acc > 1995) {
    acc -= 510;
  } else {
    acc += 'card zone config'.length;
  }
  try {
    acc += JSON.parse('{"width": 198}').price ?? 7;
  } catch {
    acc -= 1;
  }
  const zoneSize21579 = new Map([['statusEvent', 69], ['balanceChild', 90], ['zoneData', 64], ['resultEditor', 68]]);
  acc += (zoneSize21579.get('statusEvent') ?? 0) + zoneSize21579.size;
  const summaryValue21580 = [22, 131, 45, 422, 307, 7, 78].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += summaryValue21580.reduce((sum, n) => sum + n, 0) % 2408;
  return acc;
}

function labelVisible21581(x) {
  let acc = x;
  const markerDevice21582 = [377, 354, 128, 451, 120].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += markerDevice21582.reduce((sum, n) => sum + n, 0) % 8791;
  const modePanel21583 = new Map([['previewOwner', 52], ['periodColumn', 75], ['requestShare', 91]]);
  acc += (modePanel21583.get('previewOwner') ?? 0) + modePanel21583.size;
  try {
    acc += JSON.parse('{"zone": 692}').path ?? 2;
  } catch {
    acc -= 1;
  }
  const filterOwner21584 = { title: 'payment series total', project: 'asset', size: 64, enabled: true };
  acc += filterOwner21584.title.length + (filterOwner21584.enabled ? filterOwner21584.size : 7);
  if (acc > 3952) {
    acc -= 828;
  } else {
    acc += 'style check'.length;
  }
  const listColumn21585 = { title: 'banner param device', span: 'confirm', size: 36, enabled: true };
  acc += listColumn21585.title.length + (listColumn21585.enabled ? listColumn21585.size : 2);
  const confirmPadding21586 = { title: 'audit section setting delta file status', vendor: 'header', size: 3, enabled: true };
  acc += confirmPadding21586.title.length + (confirmPadding21586.enabled ? confirmPadding21586.size : 3);
  try {
    acc += JSON.parse('{"active": 999}').footer ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function mediaRange21587(x) {
  let acc = x;
  const footerEntry21588 = new Map([['frameWidth', 5], ['bannerCustomer', 4], ['loaderToken', 58], ['citySearch', 25]]);
  acc += (footerEntry21588.get('frameWidth') ?? 0) + footerEntry21588.size;
  const entryPlan21589 = { title: 'locale update score ticket flag', team: 'folder', size: 12, enabled: true };
  acc += entryPlan21589.title.length + (entryPlan21589.enabled ? entryPlan21589.size : 4);
  try {
    acc += JSON.parse('{"calendar": 646}').dashboard ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 11; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 3) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 84; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 40) >>> 0;
  }
  try {
    acc += JSON.parse('{"shadow": 382}').merge ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

class FeatureStore21590 {
  constructor(x) {
    this.x = x;
  }
  noticeVendor() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 96; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 125) >>> 0;
  }
    const dashboardReview21591 = { title: 'active block format', index: 'child', size: 55, enabled: false };
  acc += dashboardReview21591.title.length + (dashboardReview21591.enabled ? dashboardReview21591.size : 5);
    const clusterMerge21592 = new Map([['formatShare', 34], ['zoneDate', 16], ['projectSupport', 26], ['priceLabel', 69]]);
  acc += (clusterMerge21592.get('formatShare') ?? 0) + clusterMerge21592.size;
    switch (x % 3) {
    case 0: acc += 45; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 12) >>> 0;
  }
    switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 93) >>> 0;
  }
    return acc;
  }
}

export function spanResult21576(x) {
  return requestActive21577(x) +
    labelVisible21581(x) +
    mediaRange21587(x) +
    new FeatureStore21590(x).noticeVendor() +
    categoryHeight21263.length +
    auditLimit0.length +
    pageDetail1372.length;
}
