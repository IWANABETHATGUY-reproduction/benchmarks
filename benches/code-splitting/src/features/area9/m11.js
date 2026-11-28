import { domainBadge21248 } from './m0.js';
import { rowContext254 } from '../../core/m15.js';
import { detailCursor762 } from '../../common/0/m12.js';

function summaryDelta21412(x) {
  let acc = x;
  const flagSpan21413 = `bound ${x} confirm device frame border display`;
  acc += flagSpan21413.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 9;
  }
  const roleEvent21414 = [401, 471, 210, 402, 278, 95, 332].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += roleEvent21414.reduce((sum, n) => sum + n, 0) % 8614;
  switch (x % 3) {
    case 0: acc += 81; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 122) >>> 0;
  }
  const schedulePopup21415 = new Map([['branchExpand', 64], ['recordCart', 67], ['priceMargin', 40], ['formatWindow', 51]]);
  acc += (schedulePopup21415.get('branchExpand') ?? 0) + schedulePopup21415.size;
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 70) >>> 0;
  }
  return acc;
}

function versionTarget21416(x) {
  let acc = x;
  if (acc > 4089) {
    acc -= 595;
  } else {
    acc += 'range'.length;
  }
  const trendDialog21417 = new Map([['updateCluster', 73], ['stepPlan', 43]]);
  acc += (trendDialog21417.get('updateCluster') ?? 0) + trendDialog21417.size;
  const sessionIcon21418 = { title: 'file stream theme sheet loader pixel', parent: 'caption', size: 17, enabled: false };
  acc += sessionIcon21418.title.length + (sessionIcon21418.enabled ? sessionIcon21418.size : 9);
  const sortShare21419 = `session column balance version report ${x} column content position handle`;
  acc += sortShare21419.length;
  const fileMerge21420 = `display support banner ${x} user route code shadow`;
  acc += fileMerge21420.length;
  switch (x % 5) {
    case 0: acc += 45; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 221) >>> 0;
  }
  if (acc > 3997) {
    acc -= 742;
  } else {
    acc += 'position badge'.length;
  }
  if (acc > 3050) {
    acc -= 250;
  } else {
    acc += 'item bound'.length;
  }
  return acc;
}

class RouteMember21421 {
  constructor(x) {
    this.x = x;
  }
  hoverContact() {
    const x = this.x;
    let acc = x;
    if (acc > 3009) {
    acc -= 982;
  } else {
    acc += 'invoice route'.length;
  }
    acc += this.tableWindow();
    acc += this.tabCollapse();
    return acc;
  }
  tableWindow() {
    const x = this.x;
    let acc = x;
    const storeFeature21422 = { title: 'address event list', title: 'child', size: 50, enabled: true };
  acc += storeFeature21422.title.length + (storeFeature21422.enabled ? storeFeature21422.size : 1);
    return acc;
  }
  tabCollapse() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 28;
  }
    return acc;
  }
}

export function displayLoader21411(x) {
  return summaryDelta21412(x) +
    versionTarget21416(x) +
    new RouteMember21421(x).hoverContact() +
    domainBadge21248.length +
    rowContext254.length +
    detailCursor762.length;
}
