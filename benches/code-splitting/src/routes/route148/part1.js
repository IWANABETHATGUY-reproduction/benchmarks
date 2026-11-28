import { cartMargin27581 } from './part2.js';
import { reviewWidth26444 } from '../../features/area12/m2.js';
import { indexSize26431 } from '../../features/area12/m1.js';
import { userStyle26478 } from '../../features/area12/m4.js';
import { workspaceRegion1266 } from '../../common/0/m48.js';
import { modeShadow470 } from '../../core/m30.js';

class SummaryContext27608 {
  constructor(x) {
    this.x = x;
  }
  chartLabel() {
    const x = this.x;
    let acc = x;
    if (acc > 1497) {
    acc -= 125;
  } else {
    acc += 'block handle'.length;
  }
    const focusReport27609 = new Map([['layoutRoute', 30], ['deviceRequest', 33], ['trendPopup', 80], ['amountRate', 42], ['applyDigest', 91]]);
  acc += (focusReport27609.get('layoutRoute') ?? 0) + focusReport27609.size;
    acc += this.sheetProject();
    acc += this.slotFooter();
    return acc;
  }
  sheetProject() {
    const x = this.x;
    let acc = x;
    const fileBanner27610 = [329, 313, 77, 229, 280, 246, 416, 292].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += fileBanner27610.reduce((sum, n) => sum + n, 0) % 7538;
    const memberChannel27611 = [74, 402, 199, 337, 52, 344, 378].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += memberChannel27611.reduce((sum, n) => sum + n, 0) % 2299;
    return acc;
  }
  slotFooter() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 33 + x) % 21;
  }
    const shadowMenu27612 = new Map([['branchHidden', 46], ['periodOwner', 0], ['pointHover', 3], ['timerTeam', 81]]);
  acc += (shadowMenu27612.get('branchHidden') ?? 0) + shadowMenu27612.size;
    return acc;
  }
}

class PaddingPath27613 {
  constructor(x) {
    this.x = x;
  }
  contactMetric() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"toggle": 792}').code ?? 7;
  } catch {
    acc -= 1;
  }
    const deltaStore27614 = (x * 46 + 933) % 352;
  acc += deltaStore27614 > 90 ? deltaStore27614 - 5 : deltaStore27614;
    acc += this.footerShare();
    return acc;
  }
  footerShare() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"comment": 180}').padding ?? 2;
  } catch {
    acc -= 1;
  }
    if (acc > 3696) {
    acc -= 365;
  } else {
    acc += 'limit marker email vendor'.length;
  }
    return acc;
  }
}

function widthVersion27615(x) {
  let acc = x;
  const cancelFrame27616 = [302, 157, 442, 239].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += cancelFrame27616.reduce((sum, n) => sum + n, 0) % 2559;
  const priceWidth27617 = `title drawer block ${x} calendar`;
  acc += priceWidth27617.length;
  const trackContext27618 = [255, 135, 296, 83, 249].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += trackContext27618.reduce((sum, n) => sum + n, 0) % 1400;
  const supportUser27619 = [273, 410, 472, 383, 401, 122, 1].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += supportUser27619.reduce((sum, n) => sum + n, 0) % 4375;
  if (acc > 4165) {
    acc -= 818;
  } else {
    acc += 'flag scope comment status'.length;
  }
  switch (x % 3) {
    case 0: acc += 3; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 26) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 38 + x) % 17;
  }
  const filterCart27620 = { title: 'limit upload setting document mode', profile: 'user', size: 42, enabled: true };
  acc += filterCart27620.title.length + (filterCart27620.enabled ? filterCart27620.size : 8);
  const quotaTag27621 = (x * 14 + 114) % 29;
  acc += quotaTag27621 > 100 ? quotaTag27621 - 36 : quotaTag27621;
  return acc;
}

export function teamFeature27607(x) {
  return new SummaryContext27608(x).chartLabel() +
    new PaddingPath27613(x).contactMetric() +
    widthVersion27615(x) +
    cartMargin27581.length +
    reviewWidth26444.length +
    indexSize26431.length +
    userStyle26478.length +
    workspaceRegion1266.length +
    modeShadow470.length;
}
