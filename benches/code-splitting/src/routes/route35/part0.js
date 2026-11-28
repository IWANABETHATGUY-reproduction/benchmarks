import { eventLayout10540 } from './part1.js';
import { itemFormat9613 } from '../../features/area2/m32.js';
import { balanceError9128 } from '../../features/area2/m9.js';
import { cartCategory631 } from '../../common/0/m0.js';

function mediaTrack10551(x) {
  let acc = x;
  const clusterLayout10552 = `progress task icon role caption ${x} profile batch title shadow link`;
  acc += clusterLayout10552.length;
  const childDelete10553 = { title: 'header stream buffer lookup theme frame', data: 'close', size: 11, enabled: false };
  acc += childDelete10553.title.length + (childDelete10553.enabled ? childDelete10553.size : 8);
  try {
    acc += JSON.parse('{"card": 956}').digest ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"draft": 423}').client ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

class ParentFooter10554 {
  constructor(x) {
    this.x = x;
  }
  ownerMode() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"group": 324}').shift ?? 5;
  } catch {
    acc -= 1;
  }
    const configSession10555 = new Map([['errorVisible', 73], ['paymentFile', 7], ['calendarCommit', 60], ['markerCheck', 20], ['customerCache', 99]]);
  acc += (configSession10555.get('errorVisible') ?? 0) + configSession10555.size;
    acc += this.groupFile();
    return acc;
  }
  groupFile() {
    const x = this.x;
    let acc = x;
    const ratePoint10556 = { title: 'pixel date feature invoice metric', history: 'dialog', size: 25, enabled: false };
  acc += ratePoint10556.title.length + (ratePoint10556.enabled ? ratePoint10556.size : 8);
    const captionPrice10557 = [203, 250, 10, 300].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += captionPrice10557.reduce((sum, n) => sum + n, 0) % 5140;
    return acc;
  }
}

class LocaleThread10558 {
  constructor(x) {
    this.x = x;
  }
  policyUser() {
    const x = this.x;
    let acc = x;
    if (acc > 871) {
    acc -= 414;
  } else {
    acc += 'marker'.length;
  }
    const customerDate10559 = (x * 61 + 98) % 378;
  acc += customerDate10559 > 140 ? customerDate10559 - 24 : customerDate10559;
    const cityOwner10560 = { title: 'pending code edge model', document: 'view', size: 16, enabled: false };
  acc += cityOwner10560.title.length + (cityOwner10560.enabled ? cityOwner10560.size : 2);
    acc += this.deleteSearch();
    return acc;
  }
  deleteSearch() {
    const x = this.x;
    let acc = x;
    const tooltipCell10561 = new Map([['deltaSlot', 58], ['localeItem', 3]]);
  acc += (tooltipCell10561.get('deltaSlot') ?? 0) + tooltipCell10561.size;
    switch (x % 4) {
    case 0: acc += 94; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 103) >>> 0;
  }
    const versionCancel10562 = (x * 72 + 754) % 209;
  acc += versionCancel10562 > 16 ? versionCancel10562 - 34 : versionCancel10562;
    return acc;
  }
}

export function cellBilling10550(x) {
  return mediaTrack10551(x) +
    new ParentFooter10554(x).ownerMode() +
    new LocaleThread10558(x).policyUser() +
    eventLayout10540.length +
    itemFormat9613.length +
    balanceError9128.length +
    cartCategory631.length;
}
