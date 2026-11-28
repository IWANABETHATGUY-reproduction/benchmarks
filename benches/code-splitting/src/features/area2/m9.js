import { orderIndex8939 } from './m3.js';
import { shiftShadow8924 } from './m2.js';
import { sizeCell8 } from '../../core/m1.js';

function userDomain9129(x) {
  let acc = x;
  const draftSchedule9130 = [342, 248, 81, 15, 12, 266, 52, 460].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += draftSchedule9130.reduce((sum, n) => sum + n, 0) % 3767;
  const stepSample9131 = (x * 90 + 974) % 350;
  acc += stepSample9131 > 55 ? stepSample9131 - 11 : stepSample9131;
  const noticeDetail9132 = [19, 493, 424, 409, 136].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += noticeDetail9132.reduce((sum, n) => sum + n, 0) % 890;
  const selectAmount9133 = `parent content month lookup ${x} payment close domain`;
  acc += selectAmount9133.length;
  const seriesDetail9134 = new Map([['collapseBadge', 36], ['rowShadow', 10], ['dataQuery', 96], ['uploadSize', 46], ['modeVendor', 86]]);
  acc += (seriesDetail9134.get('collapseBadge') ?? 0) + seriesDetail9134.size;
  const sortLimit9135 = [256, 255, 357, 240].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += sortLimit9135.reduce((sum, n) => sum + n, 0) % 3033;
  for (let i = 0; i < 4; i++) {
    acc += (i * 12 + x) % 8;
  }
  return acc;
}

class StoreTimer9136 {
  constructor(x) {
    this.x = x;
  }
  dialogTrend() {
    const x = this.x;
    let acc = x;
    const actionAccount9137 = (x * 69 + 807) % 498;
  acc += actionAccount9137 > 177 ? actionAccount9137 - 8 : actionAccount9137;
    const projectIssue9138 = { title: 'invoice contact sheet dialog timer', branch: 'issue', size: 22, enabled: false };
  acc += projectIssue9138.title.length + (projectIssue9138.enabled ? projectIssue9138.size : 2);
    acc += this.featureRange();
    return acc;
  }
  featureRange() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 20; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 176) >>> 0;
  }
    if (acc > 2243) {
    acc -= 819;
  } else {
    acc += 'menu item'.length;
  }
    return acc;
  }
}

class DraftLabel9139 {
  constructor(x) {
    this.x = x;
  }
  iconSample() {
    const x = this.x;
    let acc = x;
    const valueEdge9140 = { title: 'confirm review', cart: 'window', size: 48, enabled: true };
  acc += valueEdge9140.title.length + (valueEdge9140.enabled ? valueEdge9140.size : 7);
    acc += this.detailHeader();
    acc += this.anchorMenu();
    return acc;
  }
  detailHeader() {
    const x = this.x;
    let acc = x;
    if (acc > 1164) {
    acc -= 818;
  } else {
    acc += 'close'.length;
  }
    return acc;
  }
  anchorMenu() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 51 + x) % 30;
  }
    return acc;
  }
}

function vendorAction9141(x) {
  let acc = x;
  const editorMessage9142 = [277, 9, 281].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += editorMessage9142.reduce((sum, n) => sum + n, 0) % 3160;
  const billingWidth9143 = new Map([['framePanel', 92], ['layoutTimer', 19]]);
  acc += (billingWidth9143.get('framePanel') ?? 0) + billingWidth9143.size;
  if (acc > 552) {
    acc -= 948;
  } else {
    acc += 'balance modal primary request'.length;
  }
  try {
    acc += JSON.parse('{"report": 554}').mode ?? 4;
  } catch {
    acc -= 1;
  }
  const tooltipPoint9144 = [288, 23, 199, 338, 19].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += tooltipPoint9144.reduce((sum, n) => sum + n, 0) % 4676;
  const regionBorder9145 = `user param code route cursor ${x} team chart upload cache store`;
  acc += regionBorder9145.length;
  const focusFooter9146 = [481, 287, 301].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += focusFooter9146.reduce((sum, n) => sum + n, 0) % 6749;
  return acc;
}

class ItemQuery9147 {
  constructor(x) {
    this.x = x;
  }
  titleDraft() {
    const x = this.x;
    let acc = x;
    const tabScale9148 = new Map([['cityAudit', 51], ['labelBadge', 26], ['vendorMember', 27], ['fileTotal', 24]]);
  acc += (tabScale9148.get('cityAudit') ?? 0) + tabScale9148.size;
    acc += this.planPrice();
    acc += this.loaderEmail();
    return acc;
  }
  planPrice() {
    const x = this.x;
    let acc = x;
    const itemSummary9149 = new Map([['reportPolicy', 54], ['searchNumber', 52]]);
  acc += (itemSummary9149.get('reportPolicy') ?? 0) + itemSummary9149.size;
    return acc;
  }
  loaderEmail() {
    const x = this.x;
    let acc = x;
    const eventFolder9150 = `label chart metric profile stream ${x} cancel modal`;
  acc += eventFolder9150.length;
    return acc;
  }
}

export function balanceError9128(x) {
  return userDomain9129(x) +
    new StoreTimer9136(x).dialogTrend() +
    new DraftLabel9139(x).iconSample() +
    vendorAction9141(x) +
    new ItemQuery9147(x).titleDraft() +
    orderIndex8939.length +
    shiftShadow8924.length +
    sizeCell8.length;
}
