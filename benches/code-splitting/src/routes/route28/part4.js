import { rowComment10048 } from './part5.js';
import { bannerSeries8970 } from '../../features/area2/m4.js';
import { optionShare9625 } from '../../features/area2/m35.js';
import { totalUpload640 } from '../../common/0/m1.js';

function scopeDigest10070(x) {
  let acc = x;
  const marginPolicy10071 = (x * 29 + 973) % 442;
  acc += marginPolicy10071 > 158 ? marginPolicy10071 - 8 : marginPolicy10071;
  const screenMerge10072 = [302, 369, 392, 426, 111, 492, 361, 348].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += screenMerge10072.reduce((sum, n) => sum + n, 0) % 6618;
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 188) >>> 0;
  }
  const filterSelect10073 = `file team vendor apply ${x} editor handle dashboard`;
  acc += filterSelect10073.length;
  const localeScope10074 = [125, 374, 35, 329, 180, 402].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += localeScope10074.reduce((sum, n) => sum + n, 0) % 109;
  const sessionPopup10075 = (x * 68 + 151) % 447;
  acc += sessionPopup10075 > 128 ? sessionPopup10075 - 33 : sessionPopup10075;
  const blockHeight10076 = new Map([['buttonStore', 69], ['drawerQuota', 81], ['offsetTemplate', 69], ['hoverDocument', 0]]);
  acc += (blockHeight10076.get('buttonStore') ?? 0) + blockHeight10076.size;
  switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 90) >>> 0;
  }
  return acc;
}

function applyColumn10077(x) {
  let acc = x;
  const ruleUpdate10078 = new Map([['targetBorder', 20], ['detailContact', 2], ['dashboardBlock', 93], ['cursorHeader', 24], ['codeCode', 16]]);
  acc += (ruleUpdate10078.get('targetBorder') ?? 0) + ruleUpdate10078.size;
  const routeAsset10079 = (x * 69 + 867) % 206;
  acc += routeAsset10079 > 104 ? routeAsset10079 - 34 : routeAsset10079;
  const deleteCaption10080 = (x * 38 + 593) % 272;
  acc += deleteCaption10080 > 38 ? deleteCaption10080 - 33 : deleteCaption10080;
  const buttonRole10081 = { title: 'sort pixel index media', cart: 'metric', size: 29, enabled: false };
  acc += buttonRole10081.title.length + (buttonRole10081.enabled ? buttonRole10081.size : 5);
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 3) >>> 0;
  }
  return acc;
}

class TooltipSearch10082 {
  constructor(x) {
    this.x = x;
  }
  offsetParent() {
    const x = this.x;
    let acc = x;
    const quotaSeries10083 = { title: 'result content queue active', delta: 'cart', size: 22, enabled: true };
  acc += quotaSeries10083.title.length + (quotaSeries10083.enabled ? quotaSeries10083.size : 2);
    const shadowRecord10084 = new Map([['frameTable', 4], ['pickerError', 95]]);
  acc += (shadowRecord10084.get('frameTable') ?? 0) + shadowRecord10084.size;
    acc += this.titleTotal();
    return acc;
  }
  titleTotal() {
    const x = this.x;
    let acc = x;
    const tooltipButton10085 = `screen folder thread editor dashboard ${x} history review update summary payment`;
  acc += tooltipButton10085.length;
    const limitTotal10086 = (x * 59 + 707) % 176;
  acc += limitTotal10086 > 137 ? limitTotal10086 - 30 : limitTotal10086;
    return acc;
  }
}

export function versionLookup10069(x) {
  return scopeDigest10070(x) +
    applyColumn10077(x) +
    new TooltipSearch10082(x).offsetParent() +
    rowComment10048.length +
    bannerSeries8970.length +
    optionShare9625.length +
    totalUpload640.length;
}
