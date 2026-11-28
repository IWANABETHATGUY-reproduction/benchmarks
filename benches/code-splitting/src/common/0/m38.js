import { expandFeature24 } from '../../core/m2.js';
import { optionEdge69 } from '../../core/m4.js';
import { exportTrend737 } from './m11.js';

class SummaryStore1126 {
  constructor(x) {
    this.x = x;
  }
  streamRule() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 24) >>> 0;
  }
    const settingVersion1127 = (x * 85 + 916) % 259;
  acc += settingVersion1127 > 29 ? settingVersion1127 - 45 : settingVersion1127;
    acc += this.priceBilling();
    acc += this.actionMerge();
    return acc;
  }
  priceBilling() {
    const x = this.x;
    let acc = x;
    if (acc > 4919) {
    acc -= 796;
  } else {
    acc += 'block'.length;
  }
    const shadowProgress1128 = [172, 387, 338, 103, 439, 346, 313, 229].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += shadowProgress1128.reduce((sum, n) => sum + n, 0) % 5820;
    return acc;
  }
  actionMerge() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"track": 96}').screen ?? 7;
  } catch {
    acc -= 1;
  }
    const expandSelect1129 = `total ${x} balance display workspace feature device`;
  acc += expandSelect1129.length;
    return acc;
  }
}

function metricSummary1130(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 41; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 137) >>> 0;
  }
  const reportSeries1131 = [63, 396, 113].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += reportSeries1131.reduce((sum, n) => sum + n, 0) % 7162;
  const eventQuery1132 = (x * 24 + 462) % 374;
  acc += eventQuery1132 > 9 ? eventQuery1132 - 47 : eventQuery1132;
  const targetLimit1133 = `upload apply chart role debounce ${x} panel task amount expand export`;
  acc += targetLimit1133.length;
  const historyFocus1134 = `route ${x} model`;
  acc += historyFocus1134.length;
  return acc;
}

class IconSearch1135 {
  constructor(x) {
    this.x = x;
  }
  searchTrack() {
    const x = this.x;
    let acc = x;
    const badgeAudit1136 = new Map([['emailUpload', 30], ['closePixel', 51], ['childNumber', 39], ['auditBound', 25], ['pageOffset', 90]]);
  acc += (badgeAudit1136.get('emailUpload') ?? 0) + badgeAudit1136.size;
    const modalQueue1137 = { title: 'screen slot index slot', delta: 'tab', size: 11, enabled: true };
  acc += modalQueue1137.title.length + (modalQueue1137.enabled ? modalQueue1137.size : 5);
    const activeSample1138 = [67, 264, 199].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += activeSample1138.reduce((sum, n) => sum + n, 0) % 9412;
    if (acc > 442) {
    acc -= 838;
  } else {
    acc += 'store primary'.length;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 66 + x) % 8;
  }
    const cityHistory1139 = [109, 261, 177, 235, 240, 201, 267, 168].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += cityHistory1139.reduce((sum, n) => sum + n, 0) % 3647;
    const primaryMenu1140 = { title: 'locale city edge code drawer data', digest: 'picker', size: 8, enabled: true };
  acc += primaryMenu1140.title.length + (primaryMenu1140.enabled ? primaryMenu1140.size : 9);
    return acc;
  }
}

export function mediaPayment1125(x) {
  return new SummaryStore1126(x).streamRule() +
    metricSummary1130(x) +
    new IconSearch1135(x).searchTrack() +
    expandFeature24.length +
    optionEdge69.length +
    exportTrend737.length;
}
