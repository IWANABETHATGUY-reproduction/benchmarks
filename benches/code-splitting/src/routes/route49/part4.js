import { collapseHeader13124 } from './part5.js';
import { clientHistory12713 } from '../../features/area4/m23.js';
import { supportCursor12434 } from '../../features/area4/m4.js';
import { dateLocale1025 } from '../../common/0/m29.js';

function filePath13133(x) {
  let acc = x;
  const heightBanner13134 = `loader step customer address ${x} region owner label flag`;
  acc += heightBanner13134.length;
  const settingPending13135 = (x * 78 + 459) % 438;
  acc += settingPending13135 > 108 ? settingPending13135 - 37 : settingPending13135;
  const offsetDisplay13136 = [264, 354, 360].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += offsetDisplay13136.reduce((sum, n) => sum + n, 0) % 1130;
  const reportAnchor13137 = [413, 286, 461, 302, 484, 488, 149, 266].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += reportAnchor13137.reduce((sum, n) => sum + n, 0) % 7683;
  const invoiceScale13138 = `edge ${x} setting`;
  acc += invoiceScale13138.length;
  if (acc > 439) {
    acc -= 186;
  } else {
    acc += 'lookup'.length;
  }
  const rateRequest13139 = `caption email route share handle ${x} page drawer detail device popup`;
  acc += rateRequest13139.length;
  return acc;
}

class ColorAsset13140 {
  constructor(x) {
    this.x = x;
  }
  fieldChannel() {
    const x = this.x;
    let acc = x;
    const trackClose13141 = new Map([['bannerBound', 57], ['itemNotice', 29], ['seriesProject', 80]]);
  acc += (trackClose13141.get('bannerBound') ?? 0) + trackClose13141.size;
    const cursorIssue13142 = new Map([['storeSession', 58], ['sheetSort', 49], ['cancelMerge', 22]]);
  acc += (cursorIssue13142.get('storeSession') ?? 0) + cursorIssue13142.size;
    const dataPoint13143 = `config dashboard ${x} issue role`;
  acc += dataPoint13143.length;
    acc += this.scaleMargin();
    return acc;
  }
  scaleMargin() {
    const x = this.x;
    let acc = x;
    const limitDraft13144 = [215, 30, 302, 354].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += limitDraft13144.reduce((sum, n) => sum + n, 0) % 1534;
    switch (x % 4) {
    case 0: acc += 73; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 177) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 94; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 250) >>> 0;
  }
    return acc;
  }
}

function dataFrame13145(x) {
  let acc = x;
  const sectionHeight13146 = (x * 7 + 444) % 107;
  acc += sectionHeight13146 > 7 ? sectionHeight13146 - 35 : sectionHeight13146;
  const layoutField13147 = (x * 11 + 811) % 491;
  acc += layoutField13147 > 11 ? layoutField13147 - 48 : layoutField13147;
  const popupStyle13148 = (x * 34 + 459) % 202;
  acc += popupStyle13148 > 107 ? popupStyle13148 - 32 : popupStyle13148;
  try {
    acc += JSON.parse('{"setting": 390}').email ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 51 + x) % 18;
  }
  try {
    acc += JSON.parse('{"tab": 94}').list ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function teamContact13149(x) {
  let acc = x;
  const recordWidth13150 = { title: 'image footer color queue series draft', cache: 'child', size: 30, enabled: false };
  acc += recordWidth13150.title.length + (recordWidth13150.enabled ? recordWidth13150.size : 6);
  if (acc > 2153) {
    acc -= 995;
  } else {
    acc += 'handle batch request'.length;
  }
  const edgeDashboard13151 = `sort ${x} calendar document vendor notice device`;
  acc += edgeDashboard13151.length;
  return acc;
}

export function anchorPosition13132(x) {
  return filePath13133(x) +
    new ColorAsset13140(x).fieldChannel() +
    dataFrame13145(x) +
    teamContact13149(x) +
    collapseHeader13124.length +
    clientHistory12713.length +
    supportCursor12434.length +
    dateLocale1025.length;
}
