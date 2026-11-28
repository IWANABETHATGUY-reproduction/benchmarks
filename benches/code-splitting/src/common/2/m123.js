import { updateHover266 } from '../../core/m16.js';
import { totalUpload640 } from '../0/m1.js';

class SpanColor2439 {
  constructor(x) {
    this.x = x;
  }
  assetMerge() {
    const x = this.x;
    let acc = x;
    const sampleScreen2440 = [370, 48, 149].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += sampleScreen2440.reduce((sum, n) => sum + n, 0) % 5281;
    const entryPayment2441 = `debounce merge point file ticket ${x} range calendar field debounce customer`;
  acc += entryPayment2441.length;
    const billingSlot2442 = new Map([['tableStatus', 3], ['activeBuffer', 23], ['contentShare', 75], ['indexToggle', 20], ['streamPreview', 10]]);
  acc += (billingSlot2442.get('tableStatus') ?? 0) + billingSlot2442.size;
    const ticketField2443 = (x * 40 + 574) % 284;
  acc += ticketField2443 > 22 ? ticketField2443 - 38 : ticketField2443;
    try {
    acc += JSON.parse('{"layout": 606}').parent ?? 1;
  } catch {
    acc -= 1;
  }
    acc += this.ticketVisible();
    return acc;
  }
  ticketVisible() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 7; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 104) >>> 0;
  }
    const previewProgress2444 = { title: 'size category', format: 'commit', size: 2, enabled: true };
  acc += previewProgress2444.title.length + (previewProgress2444.enabled ? previewProgress2444.size : 3);
    const reportApply2445 = new Map([['auditRule', 35], ['errorModal', 5], ['featureMarker', 56]]);
  acc += (reportApply2445.get('auditRule') ?? 0) + reportApply2445.size;
    const tabTrend2446 = new Map([['metricStatus', 78], ['tagAsset', 88]]);
  acc += (tabTrend2446.get('metricStatus') ?? 0) + tabTrend2446.size;
    const markerFeature2447 = `support schedule ${x} screen table commit chart`;
  acc += markerFeature2447.length;
    return acc;
  }
}

function contextStatus2448(x) {
  let acc = x;
  const titleDevice2449 = (x * 6 + 722) % 95;
  acc += titleDevice2449 > 55 ? titleDevice2449 - 41 : titleDevice2449;
  switch (x % 3) {
    case 0: acc += 78; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 42) >>> 0;
  }
  try {
    acc += JSON.parse('{"invoice": 374}').step ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 93; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 81) >>> 0;
  }
  return acc;
}

export function chartFormat2438(x) {
  return new SpanColor2439(x).assetMerge() +
    contextStatus2448(x) +
    updateHover266.length +
    totalUpload640.length;
}
