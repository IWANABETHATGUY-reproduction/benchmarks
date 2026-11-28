import { auditLimit0 } from '../../core/m0.js';

function popupQuota2071(x) {
  let acc = x;
  const cardSelect2072 = new Map([['frameMedia', 84], ['settingSlot', 4], ['detailShare', 98]]);
  acc += (cardSelect2072.get('frameMedia') ?? 0) + cardSelect2072.size;
  const expandHidden2073 = { title: 'loader track', footer: 'review', size: 42, enabled: true };
  acc += expandHidden2073.title.length + (expandHidden2073.enabled ? expandHidden2073.size : 8);
  for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 11;
  }
  const pixelColor2074 = [280, 457, 422, 137, 149, 118, 256].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += pixelColor2074.reduce((sum, n) => sum + n, 0) % 6153;
  const configTable2075 = new Map([['colorCaption', 63], ['imageMargin', 60], ['auditParent', 32]]);
  acc += (configTable2075.get('colorCaption') ?? 0) + configTable2075.size;
  return acc;
}

class ConfirmContent2076 {
  constructor(x) {
    this.x = x;
  }
  sampleActive() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 19; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 83) >>> 0;
  }
    const auditChannel2077 = new Map([['displayHidden', 48], ['cacheDrawer', 7], ['activeCode', 67]]);
  acc += (auditChannel2077.get('displayHidden') ?? 0) + auditChannel2077.size;
    const drawerTitle2078 = `cluster ${x} section span total`;
  acc += drawerTitle2078.length;
    const offsetPixel2079 = `code banner store ${x} vendor upload active summary`;
  acc += offsetPixel2079.length;
    const summaryCaption2080 = new Map([['dialogMode', 7], ['resultComment', 74], ['configSpan', 65]]);
  acc += (summaryCaption2080.get('dialogMode') ?? 0) + summaryCaption2080.size;
    acc += this.settingCategory();
    return acc;
  }
  settingCategory() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 89; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 75) >>> 0;
  }
    const configPanel2081 = { title: 'period window collapse image', banner: 'commit', size: 38, enabled: true };
  acc += configPanel2081.title.length + (configPanel2081.enabled ? configPanel2081.size : 5);
    switch (x % 5) {
    case 0: acc += 34; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 161) >>> 0;
  }
    const numberFile2082 = [368, 207, 49, 335].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += numberFile2082.reduce((sum, n) => sum + n, 0) % 7179;
    const configEmail2083 = [411, 140, 72, 369, 90].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += configEmail2083.reduce((sum, n) => sum + n, 0) % 3235;
    return acc;
  }
}

function popupRole2084(x) {
  let acc = x;
  const screenExpand2085 = new Map([['scaleMerge', 7], ['contentEvent', 83], ['debounceMessage', 85], ['errorDomain', 99], ['rateBilling', 38]]);
  acc += (screenExpand2085.get('scaleMerge') ?? 0) + screenExpand2085.size;
  switch (x % 3) {
    case 0: acc += 67; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 240) >>> 0;
  }
  const addressBound2086 = new Map([['actionEvent', 64], ['menuHidden', 33]]);
  acc += (addressBound2086.get('actionEvent') ?? 0) + addressBound2086.size;
  const rangeThread2087 = (x * 93 + 804) % 403;
  acc += rangeThread2087 > 133 ? rangeThread2087 - 36 : rangeThread2087;
  const templateFrame2088 = (x * 65 + 989) % 155;
  acc += templateFrame2088 > 154 ? templateFrame2088 - 24 : templateFrame2088;
  const searchEntry2089 = `panel data summary limit panel ${x} margin order tag month`;
  acc += searchEntry2089.length;
  try {
    acc += JSON.parse('{"file": 944}').select ?? 5;
  } catch {
    acc -= 1;
  }
  const themeSearch2090 = new Map([['detailFlag', 28], ['bannerBlock', 14]]);
  acc += (themeSearch2090.get('detailFlag') ?? 0) + themeSearch2090.size;
  const reportMode2091 = (x * 70 + 513) % 22;
  acc += reportMode2091 > 67 ? reportMode2091 - 40 : reportMode2091;
  return acc;
}

export function commitSort2070(x) {
  return popupQuota2071(x) +
    new ConfirmContent2076(x).sampleActive() +
    popupRole2084(x) +
    auditLimit0.length;
}
