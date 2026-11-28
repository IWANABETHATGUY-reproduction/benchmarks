import { subMonths as dfSubMonths } from 'date-fns';
import { versionMargin15736 } from './m2.js';
import { auditLimit0 } from '../../core/m0.js';

class ThemePoint15743 {
  constructor(x) {
    this.x = x;
  }
  iconMetric() {
    const x = this.x;
    let acc = x;
    const threadBound15744 = [295, 371, 397, 129].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += threadBound15744.reduce((sum, n) => sum + n, 0) % 2476;
    acc += this.offsetAction();
    acc += this.layoutFooter();
    return acc;
  }
  offsetAction() {
    const x = this.x;
    let acc = x;
    const fieldData15745 = `limit expand shadow loader margin ${x} role`;
  acc += fieldData15745.length;
    return acc;
  }
  layoutFooter() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 79; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 110) >>> 0;
  }
    return acc;
  }
}

function searchBadge15746(x) {
  let acc = x;
  const emailShadow15747 = (x * 8 + 424) % 456;
  acc += emailShadow15747 > 95 ? emailShadow15747 - 37 : emailShadow15747;
  const routeSupport15748 = (x * 71 + 605) % 258;
  acc += routeSupport15748 > 180 ? routeSupport15748 - 30 : routeSupport15748;
  const userFeature15749 = { title: 'check support', image: 'support', size: 7, enabled: false };
  acc += userFeature15749.title.length + (userFeature15749.enabled ? userFeature15749.size : 2);
  for (let i = 0; i < 2; i++) {
    acc += (i * 70 + x) % 16;
  }
  const paramBound15750 = (x * 4 + 554) % 27;
  acc += paramBound15750 > 73 ? paramBound15750 - 49 : paramBound15750;
  return acc;
}

function tagNotice15751(x) {
  let acc = x;
  const categoryFolder15752 = (x * 61 + 293) % 68;
  acc += categoryFolder15752 > 43 ? categoryFolder15752 - 41 : categoryFolder15752;
  const marginConfirm15753 = (x * 33 + 988) % 222;
  acc += marginConfirm15753 > 38 ? marginConfirm15753 - 38 : marginConfirm15753;
  const eventSchedule15754 = [412, 116, 448, 200, 458, 51, 70].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += eventSchedule15754.reduce((sum, n) => sum + n, 0) % 9814;
  if (acc > 4738) {
    acc -= 591;
  } else {
    acc += 'review tooltip'.length;
  }
  const filterPrice15755 = { title: 'batch dialog context document', badge: 'upload', size: 35, enabled: true };
  acc += filterPrice15755.title.length + (filterPrice15755.enabled ? filterPrice15755.size : 5);
  const countParam15756 = new Map([['positionVisible', 72], ['screenResult', 48], ['sourceMonth', 30]]);
  acc += (countParam15756.get('positionVisible') ?? 0) + countParam15756.size;
  return acc;
}

function hoverToken15757(x) {
  let acc = x;
  const pricePayment15758 = new Map([['taskQueue', 11], ['historyIndex', 64], ['shiftDebounce', 53], ['rangeChild', 30]]);
  acc += (pricePayment15758.get('taskQueue') ?? 0) + pricePayment15758.size;
  switch (x % 4) {
    case 0: acc += 77; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  return acc;
}

export function displayPanel15742(x) {
  return new ThemePoint15743(x).iconMetric() +
    searchBadge15746(x) +
    tagNotice15751(x) +
    hoverToken15757(x) +
    dfSubMonths.length +
    versionMargin15736.length +
    auditLimit0.length;
}
