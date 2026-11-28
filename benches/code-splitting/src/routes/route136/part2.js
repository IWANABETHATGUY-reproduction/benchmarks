import { cursorApply25639 } from './part3.js';
import { branchInvoice24947 } from '../../features/area11/m20.js';
import { noticeScope24651 } from '../../features/area11/m3.js';
import { hoverClient658 } from '../../common/0/m4.js';
import { layoutMargin119 } from '../../core/m7.js';

class ClientFrame25655 {
  constructor(x) {
    this.x = x;
  }
  applyModal() {
    const x = this.x;
    let acc = x;
    const eventFocus25656 = new Map([['modelDocument', 54], ['requestSlot', 9], ['streamQuery', 91], ['mergeBadge', 34]]);
  acc += (eventFocus25656.get('modelDocument') ?? 0) + eventFocus25656.size;
    const sortPanel25657 = [233, 327, 62].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += sortPanel25657.reduce((sum, n) => sum + n, 0) % 1125;
    acc += this.iconMonth();
    acc += this.dialogMetric();
    return acc;
  }
  iconMonth() {
    const x = this.x;
    let acc = x;
    const sourceCollapse25658 = new Map([['configPixel', 39], ['vendorField', 31], ['badgeProfile', 63]]);
  acc += (sourceCollapse25658.get('configPixel') ?? 0) + sourceCollapse25658.size;
    for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 30;
  }
    return acc;
  }
  dialogMetric() {
    const x = this.x;
    let acc = x;
    const categoryEntry25659 = [293, 423, 40, 440, 80, 107, 0, 210].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += categoryEntry25659.reduce((sum, n) => sum + n, 0) % 7579;
    const offsetNumber25660 = [196, 198, 237, 65, 84].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += offsetNumber25660.reduce((sum, n) => sum + n, 0) % 1207;
    return acc;
  }
}

function loaderQuery25661(x) {
  let acc = x;
  const documentPosition25662 = new Map([['codeCard', 29], ['indexQuota', 18], ['bannerLayout', 6], ['groupPicker', 38], ['pointHistory', 86]]);
  acc += (documentPosition25662.get('codeCard') ?? 0) + documentPosition25662.size;
  const indexResult25663 = (x * 16 + 822) % 304;
  acc += indexResult25663 > 186 ? indexResult25663 - 25 : indexResult25663;
  const paymentItem25664 = [33, 160, 53, 155, 401, 381, 4].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += paymentItem25664.reduce((sum, n) => sum + n, 0) % 2052;
  switch (x % 5) {
    case 0: acc += 36; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 51) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 25;
  }
  if (acc > 4446) {
    acc -= 138;
  } else {
    acc += 'panel picker profile channel'.length;
  }
  if (acc > 3433) {
    acc -= 632;
  } else {
    acc += 'hidden category count stream'.length;
  }
  try {
    acc += JSON.parse('{"issue": 581}').result ?? 4;
  } catch {
    acc -= 1;
  }
  const contactBalance25665 = `field client ${x} feature`;
  acc += contactBalance25665.length;
  return acc;
}

function childImage25666(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"tooltip": 676}').size ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"input": 456}').email ?? 3;
  } catch {
    acc -= 1;
  }
  const titleTarget25667 = new Map([['expandCell', 19], ['localeStep', 82], ['boundLocale', 55], ['rateComment', 47], ['billingSearch', 63]]);
  acc += (titleTarget25667.get('expandCell') ?? 0) + titleTarget25667.size;
  const searchMarker25668 = { title: 'cache period owner loader', amount: 'billing', size: 26, enabled: true };
  acc += searchMarker25668.title.length + (searchMarker25668.enabled ? searchMarker25668.size : 2);
  const rangeLoader25669 = [258, 203, 168, 169, 446].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += rangeLoader25669.reduce((sum, n) => sum + n, 0) % 1409;
  try {
    acc += JSON.parse('{"loader": 803}').file ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 3898) {
    acc -= 728;
  } else {
    acc += 'column timer'.length;
  }
  switch (x % 4) {
    case 0: acc += 97; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 254) >>> 0;
  }
  return acc;
}

function widthPicker25670(x) {
  let acc = x;
  const groupBuffer25671 = (x * 36 + 311) % 403;
  acc += groupBuffer25671 > 158 ? groupBuffer25671 - 27 : groupBuffer25671;
  try {
    acc += JSON.parse('{"check": 565}').collapse ?? 3;
  } catch {
    acc -= 1;
  }
  const optionStore25672 = `focus ${x} route input price search`;
  acc += optionStore25672.length;
  try {
    acc += JSON.parse('{"color": 62}').theme ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function projectPosition25654(x) {
  return new ClientFrame25655(x).applyModal() +
    loaderQuery25661(x) +
    childImage25666(x) +
    widthPicker25670(x) +
    cursorApply25639.length +
    branchInvoice24947.length +
    noticeScope24651.length +
    hoverClient658.length +
    layoutMargin119.length;
}
