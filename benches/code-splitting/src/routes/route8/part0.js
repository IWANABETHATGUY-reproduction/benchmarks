import { screenBilling7058 } from './part1.js';
import { badgeMerge5490 } from '../../features/area0/m10.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';

class SeriesTitle7130 {
  constructor(x) {
    this.x = x;
  }
  priceBilling() {
    const x = this.x;
    let acc = x;
    const quotaOrder7131 = new Map([['itemSample', 59], ['tokenDraft', 42]]);
  acc += (quotaOrder7131.get('itemSample') ?? 0) + quotaOrder7131.size;
    const eventTheme7132 = new Map([['tagToken', 83], ['columnExpand', 50]]);
  acc += (eventTheme7132.get('tagToken') ?? 0) + eventTheme7132.size;
    acc += this.updateData();
    return acc;
  }
  updateData() {
    const x = this.x;
    let acc = x;
    const frameQueue7133 = (x * 52 + 932) % 357;
  acc += frameQueue7133 > 146 ? frameQueue7133 - 41 : frameQueue7133;
    const markerMargin7134 = `range theme format series payment ${x} score`;
  acc += markerMargin7134.length;
    return acc;
  }
}

class AssetReport7135 {
  constructor(x) {
    this.x = x;
  }
  styleClose() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 28 + x) % 30;
  }
    const optionRequest7136 = `data upload task ${x} label version domain focus`;
  acc += optionRequest7136.length;
    const rangeSession7137 = new Map([['datePopup', 7], ['errorMonth', 23], ['optionRequest', 47], ['featureLimit', 77]]);
  acc += (rangeSession7137.get('datePopup') ?? 0) + rangeSession7137.size;
    if (acc > 3671) {
    acc -= 509;
  } else {
    acc += 'icon'.length;
  }
    switch (x % 4) {
    case 0: acc += 95; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 72) >>> 0;
  }
    const branchSession7138 = new Map([['positionCity', 34], ['emailZone', 82]]);
  acc += (branchSession7138.get('positionCity') ?? 0) + branchSession7138.size;
    const historyRole7139 = (x * 72 + 393) % 196;
  acc += historyRole7139 > 75 ? historyRole7139 - 24 : historyRole7139;
    if (acc > 368) {
    acc -= 208;
  } else {
    acc += 'detail cart'.length;
  }
    return acc;
  }
}

function settingEvent7140(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"param": 893}').edge ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 31;
  }
  const mergeEdge7141 = [144, 26, 471, 497].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += mergeEdge7141.reduce((sum, n) => sum + n, 0) % 7452;
  const zoneMessage7142 = [344, 218, 355, 242, 166].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += zoneMessage7142.reduce((sum, n) => sum + n, 0) % 4462;
  try {
    acc += JSON.parse('{"folder": 676}').param ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function displayMenu7129(x) {
  return new SeriesTitle7130(x).priceBilling() +
    new AssetReport7135(x).styleClose() +
    settingEvent7140(x) +
    screenBilling7058.length +
    badgeMerge5490.length +
    featureHistory5386.length +
    totalUpload640.length;
}
