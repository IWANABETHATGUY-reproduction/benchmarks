import { featureHistory5386 } from './m0.js';
import { metricInput5399 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { screenAnchor645 } from '../../common/0/m2.js';

class CountCollapse5496 {
  constructor(x) {
    this.x = x;
  }
  menuInput() {
    const x = this.x;
    let acc = x;
    const fieldHandle5497 = `button ${x} view layout`;
  acc += fieldHandle5497.length;
    const commentVersion5498 = (x * 74 + 898) % 406;
  acc += commentVersion5498 > 199 ? commentVersion5498 - 13 : commentVersion5498;
    const cancelDevice5499 = (x * 71 + 609) % 478;
  acc += cancelDevice5499 > 198 ? cancelDevice5499 - 5 : cancelDevice5499;
    acc += this.shadowMode();
    acc += this.dateSection();
    return acc;
  }
  shadowMode() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 53 + x) % 14;
  }
    const themeError5500 = { title: 'child quota flag version', menu: 'total', size: 35, enabled: false };
  acc += themeError5500.title.length + (themeError5500.enabled ? themeError5500.size : 2);
    if (acc > 1104) {
    acc -= 740;
  } else {
    acc += 'metric cluster'.length;
  }
    return acc;
  }
  dateSection() {
    const x = this.x;
    let acc = x;
    const listOption5501 = [430, 472, 452].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += listOption5501.reduce((sum, n) => sum + n, 0) % 4545;
    switch (x % 5) {
    case 0: acc += 70; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 16) >>> 0;
  }
    const styleSource5502 = { title: 'client account history block vendor', list: 'toggle', size: 34, enabled: true };
  acc += styleSource5502.title.length + (styleSource5502.enabled ? styleSource5502.size : 3);
    return acc;
  }
}

class ScreenAsset5503 {
  constructor(x) {
    this.x = x;
  }
  rateParent() {
    const x = this.x;
    let acc = x;
    const viewFrame5504 = [1, 122, 188, 127, 346].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += viewFrame5504.reduce((sum, n) => sum + n, 0) % 7117;
    const amountTrack5505 = `email ${x} report`;
  acc += amountTrack5505.length;
    acc += this.noticeBilling();
    acc += this.paddingScope();
    return acc;
  }
  noticeBilling() {
    const x = this.x;
    let acc = x;
    const menuDevice5506 = new Map([['configCategory', 73], ['contextFrame', 93], ['badgeReview', 60]]);
  acc += (menuDevice5506.get('configCategory') ?? 0) + menuDevice5506.size;
    switch (x % 5) {
    case 0: acc += 56; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 51) >>> 0;
  }
    return acc;
  }
  paddingScope() {
    const x = this.x;
    let acc = x;
    const modelToggle5507 = new Map([['requestPreview', 82], ['invoiceBalance', 81]]);
  acc += (modelToggle5507.get('requestPreview') ?? 0) + modelToggle5507.size;
    switch (x % 3) {
    case 0: acc += 70; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 30) >>> 0;
  }
    return acc;
  }
}

function dateVisible5508(x) {
  let acc = x;
  if (acc > 1364) {
    acc -= 93;
  } else {
    acc += 'data format'.length;
  }
  const sectionCache5509 = [355, 104, 482, 119, 263, 125, 119, 401].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += sectionCache5509.reduce((sum, n) => sum + n, 0) % 6945;
  switch (x % 4) {
    case 0: acc += 82; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 239) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 192) >>> 0;
  }
  const bannerQuota5510 = new Map([['contactSetting', 49], ['historyTable', 91], ['deleteUser', 89]]);
  acc += (bannerQuota5510.get('contactSetting') ?? 0) + bannerQuota5510.size;
  try {
    acc += JSON.parse('{"span": 154}').point ?? 3;
  } catch {
    acc -= 1;
  }
  const ownerResult5511 = (x * 45 + 909) % 183;
  acc += ownerResult5511 > 76 ? ownerResult5511 - 10 : ownerResult5511;
  return acc;
}

export function reportTask5495(x) {
  return new CountCollapse5496(x).menuInput() +
    new ScreenAsset5503(x).rateParent() +
    dateVisible5508(x) +
    featureHistory5386.length +
    metricInput5399.length +
    auditLimit0.length +
    screenAnchor645.length;
}
