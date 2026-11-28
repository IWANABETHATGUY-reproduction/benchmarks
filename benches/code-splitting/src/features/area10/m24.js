import { themePayment195 } from '../../core/m13.js';

function cellDebounce23209(x) {
  let acc = x;
  const drawerCity23210 = (x * 26 + 17) % 69;
  acc += drawerCity23210 > 156 ? drawerCity23210 - 18 : drawerCity23210;
  const mediaDraft23211 = new Map([['bannerBilling', 59], ['settingLayout', 83], ['threadMerge', 59]]);
  acc += (mediaDraft23211.get('bannerBilling') ?? 0) + mediaDraft23211.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 38 + x) % 8;
  }
  const deltaResult23212 = new Map([['dateTitle', 87], ['dialogStore', 83]]);
  acc += (deltaResult23212.get('dateTitle') ?? 0) + deltaResult23212.size;
  const policyDisplay23213 = `path cursor ${x} channel`;
  acc += policyDisplay23213.length;
  switch (x % 3) {
    case 0: acc += 57; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 226) >>> 0;
  }
  if (acc > 2907) {
    acc -= 515;
  } else {
    acc += 'visible rule device'.length;
  }
  return acc;
}

function ticketScreen23214(x) {
  let acc = x;
  if (acc > 1406) {
    acc -= 153;
  } else {
    acc += 'audit token'.length;
  }
  const totalCalendar23215 = [79, 264, 119].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += totalCalendar23215.reduce((sum, n) => sum + n, 0) % 7120;
  const applyCell23216 = [362, 118, 24, 499, 480].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += applyCell23216.reduce((sum, n) => sum + n, 0) % 6401;
  const supportCaption23217 = [358, 55, 293, 328, 196, 330].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += supportCaption23217.reduce((sum, n) => sum + n, 0) % 7808;
  return acc;
}

function tokenModel23218(x) {
  let acc = x;
  const stylePreview23219 = { title: 'context price', schedule: 'vendor', size: 45, enabled: true };
  acc += stylePreview23219.title.length + (stylePreview23219.enabled ? stylePreview23219.size : 9);
  const folderMerge23220 = `modal mode ${x} badge search history`;
  acc += folderMerge23220.length;
  const borderBanner23221 = `series span price ${x} buffer table`;
  acc += borderBanner23221.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 27;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 71 + x) % 7;
  }
  const statusCursor23222 = [382, 179, 118, 91, 223, 245].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += statusCursor23222.reduce((sum, n) => sum + n, 0) % 8390;
  return acc;
}

function contactCommit23223(x) {
  let acc = x;
  if (acc > 3903) {
    acc -= 174;
  } else {
    acc += 'path style calendar device'.length;
  }
  const cursorPolicy23224 = new Map([['buttonAsset', 77], ['settingBorder', 91], ['selectAction', 12]]);
  acc += (cursorPolicy23224.get('buttonAsset') ?? 0) + cursorPolicy23224.size;
  const regionFeature23225 = { title: 'edge asset check list config role', device: 'category', size: 50, enabled: false };
  acc += regionFeature23225.title.length + (regionFeature23225.enabled ? regionFeature23225.size : 3);
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 21;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 29;
  }
  return acc;
}

class ContextStep23226 {
  constructor(x) {
    this.x = x;
  }
  marginItem() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 189) >>> 0;
  }
    if (acc > 4109) {
    acc -= 555;
  } else {
    acc += 'team'.length;
  }
    acc += this.borderAction();
    acc += this.markerVisible();
    return acc;
  }
  borderAction() {
    const x = this.x;
    let acc = x;
    const customerModal23227 = new Map([['sessionWorkspace', 80], ['scoreApply', 42]]);
  acc += (customerModal23227.get('sessionWorkspace') ?? 0) + customerModal23227.size;
    try {
    acc += JSON.parse('{"input": 766}').theme ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  markerVisible() {
    const x = this.x;
    let acc = x;
    if (acc > 397) {
    acc -= 866;
  } else {
    acc += 'query editor'.length;
  }
    const sizeScope23228 = new Map([['monthAnchor', 53], ['shiftIcon', 91]]);
  acc += (sizeScope23228.get('monthAnchor') ?? 0) + sizeScope23228.size;
    return acc;
  }
}

function boundCalendar23229(x) {
  let acc = x;
  const filterCluster23230 = (x * 12 + 743) % 453;
  acc += filterCluster23230 > 62 ? filterCluster23230 - 38 : filterCluster23230;
  const folderVisible23231 = new Map([['codeCustomer', 69], ['closeDialog', 85], ['edgeOption', 35], ['ticketCategory', 31]]);
  acc += (folderVisible23231.get('codeCustomer') ?? 0) + folderVisible23231.size;
  try {
    acc += JSON.parse('{"zone": 652}').schedule ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function checkTooltip23208(x) {
  return cellDebounce23209(x) +
    ticketScreen23214(x) +
    tokenModel23218(x) +
    contactCommit23223(x) +
    new ContextStep23226(x).marginItem() +
    boundCalendar23229(x) +
    themePayment195.length;
}
