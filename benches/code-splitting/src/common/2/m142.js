import { sizeCell8 } from '../../core/m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { rateDashboard1174 } from '../0/m41.js';

class ProgressDraft2659 {
  constructor(x) {
    this.x = x;
  }
  planSetting() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 74; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 123) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 50 + x) % 29;
  }
    switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 139) >>> 0;
  }
    acc += this.streamPeriod();
    return acc;
  }
  streamPeriod() {
    const x = this.x;
    let acc = x;
    const rateShadow2660 = (x * 15 + 706) % 278;
  acc += rateShadow2660 > 157 ? rateShadow2660 - 47 : rateShadow2660;
    const widthTab2661 = new Map([['metricMerge', 80], ['bufferCart', 4], ['checkQueue', 62], ['applyBlock', 65], ['applyShare', 50]]);
  acc += (widthTab2661.get('metricMerge') ?? 0) + widthTab2661.size;
    const layoutMessage2662 = new Map([['cursorTask', 18], ['supportPeriod', 39]]);
  acc += (layoutMessage2662.get('cursorTask') ?? 0) + layoutMessage2662.size;
    return acc;
  }
}

class MetricLabel2663 {
  constructor(x) {
    this.x = x;
  }
  addressScore() {
    const x = this.x;
    let acc = x;
    const ruleBanner2664 = (x * 84 + 837) % 151;
  acc += ruleBanner2664 > 100 ? ruleBanner2664 - 2 : ruleBanner2664;
    const themeRegion2665 = new Map([['scheduleMerge', 32], ['edgeFolder', 18], ['searchSheet', 55]]);
  acc += (themeRegion2665.get('scheduleMerge') ?? 0) + themeRegion2665.size;
    try {
    acc += JSON.parse('{"vendor": 57}').code ?? 7;
  } catch {
    acc -= 1;
  }
    switch (x % 4) {
    case 0: acc += 75; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 100) >>> 0;
  }
    return acc;
  }
}

function pickerDetail2666(x) {
  let acc = x;
  const bufferLimit2667 = { title: 'pending session', rate: 'account', size: 28, enabled: false };
  acc += bufferLimit2667.title.length + (bufferLimit2667.enabled ? bufferLimit2667.size : 4);
  return acc;
}

export function digestBanner2658(x) {
  return new ProgressDraft2659(x).planSetting() +
    new MetricLabel2663(x).addressScore() +
    pickerDetail2666(x) +
    sizeCell8.length +
    auditLimit0.length +
    rateDashboard1174.length;
}
