import { auditLimit0 } from '../../core/m0.js';
import { markerCart1590 } from './m74.js';

class BoundDetail1735 {
  constructor(x) {
    this.x = x;
  }
  screenPrice() {
    const x = this.x;
    let acc = x;
    const spanNumber1736 = (x * 90 + 842) % 446;
  acc += spanNumber1736 > 104 ? spanNumber1736 - 30 : spanNumber1736;
    const childUser1737 = [355, 450, 491, 229, 196, 17, 119, 205].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += childUser1737.reduce((sum, n) => sum + n, 0) % 8874;
    acc += this.pendingPeriod();
    acc += this.toggleImage();
    return acc;
  }
  pendingPeriod() {
    const x = this.x;
    let acc = x;
    if (acc > 1053) {
    acc -= 253;
  } else {
    acc += 'edge padding point'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 29 + x) % 28;
  }
    return acc;
  }
  toggleImage() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"issue": 975}').zone ?? 8;
  } catch {
    acc -= 1;
  }
    const sessionCalendar1738 = [214, 323, 344, 103].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += sessionCalendar1738.reduce((sum, n) => sum + n, 0) % 4236;
    return acc;
  }
}

function dataItem1739(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 21 + x) % 28;
  }
  switch (x % 4) {
    case 0: acc += 13; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 76) >>> 0;
  }
  const assetProfile1740 = `debounce vendor path detail ${x} cache mode`;
  acc += assetProfile1740.length;
  return acc;
}

function commitMenu1741(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 87; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 79) >>> 0;
  }
  const configPlan1742 = (x * 93 + 605) % 333;
  acc += configPlan1742 > 179 ? configPlan1742 - 34 : configPlan1742;
  const checkRange1743 = `feature visible ${x} asset sort owner link`;
  acc += checkRange1743.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 29;
  }
  return acc;
}

class WidthPixel1744 {
  constructor(x) {
    this.x = x;
  }
  emailSection() {
    const x = this.x;
    let acc = x;
    const badgeDocument1745 = [126, 457, 223].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += badgeDocument1745.reduce((sum, n) => sum + n, 0) % 4222;
    const shadowPanel1746 = [395, 343, 445, 483, 305, 151, 405, 395].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += shadowPanel1746.reduce((sum, n) => sum + n, 0) % 6961;
    acc += this.shiftRegion();
    acc += this.shadowBadge();
    return acc;
  }
  shiftRegion() {
    const x = this.x;
    let acc = x;
    const zoneCancel1747 = [46, 260, 312, 278, 16, 364].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += zoneCancel1747.reduce((sum, n) => sum + n, 0) % 1075;
    try {
    acc += JSON.parse('{"button": 197}').list ?? 6;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  shadowBadge() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 73; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 235) >>> 0;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 64 + x) % 26;
  }
    return acc;
  }
}

function configCode1748(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 96; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 94) >>> 0;
  }
  const zoneSetting1749 = (x * 35 + 427) % 298;
  acc += zoneSetting1749 > 72 ? zoneSetting1749 - 49 : zoneSetting1749;
  const edgeContact1750 = (x * 57 + 973) % 321;
  acc += edgeContact1750 > 46 ? edgeContact1750 - 38 : edgeContact1750;
  const primaryProfile1751 = { title: 'loader update detail', invoice: 'step', size: 23, enabled: false };
  acc += primaryProfile1751.title.length + (primaryProfile1751.enabled ? primaryProfile1751.size : 1);
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 27;
  }
  const rangeScreen1752 = new Map([['iconCollapse', 67], ['ruleEditor', 23]]);
  acc += (rangeScreen1752.get('iconCollapse') ?? 0) + rangeScreen1752.size;
  if (acc > 2399) {
    acc -= 954;
  } else {
    acc += 'branch'.length;
  }
  try {
    acc += JSON.parse('{"preview": 37}').profile ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 4334) {
    acc -= 321;
  } else {
    acc += 'share'.length;
  }
  return acc;
}

function regionDialog1753(x) {
  let acc = x;
  const numberCursor1754 = { title: 'team debounce project sheet', active: 'locale', size: 38, enabled: true };
  acc += numberCursor1754.title.length + (numberCursor1754.enabled ? numberCursor1754.size : 6);
  return acc;
}

export function viewEmail1734(x) {
  return new BoundDetail1735(x).screenPrice() +
    dataItem1739(x) +
    commitMenu1741(x) +
    new WidthPixel1744(x).emailSection() +
    configCode1748(x) +
    regionDialog1753(x) +
    auditLimit0.length +
    markerCart1590.length;
}
