import { groupContact12372 } from './m0.js';
import { ticketPoint12404 } from './m2.js';
import { expandFeature24 } from '../../core/m2.js';

class ExpandTag12583 {
  constructor(x) {
    this.x = x;
  }
  buttonPadding() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 4; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 207) >>> 0;
  }
    const branchSupport12584 = [284, 35, 175, 67, 59, 256].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += branchSupport12584.reduce((sum, n) => sum + n, 0) % 4715;
    acc += this.pointHistory();
    return acc;
  }
  pointHistory() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 15;
  }
    switch (x % 3) {
    case 0: acc += 61; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 181) >>> 0;
  }
    return acc;
  }
}

function scopeMember12585(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 66; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 51) >>> 0;
  }
  const balanceCell12586 = (x * 83 + 407) % 379;
  acc += balanceCell12586 > 44 ? balanceCell12586 - 46 : balanceCell12586;
  const heightStatus12587 = (x * 60 + 935) % 474;
  acc += heightStatus12587 > 106 ? heightStatus12587 - 43 : heightStatus12587;
  const activeShare12588 = (x * 79 + 54) % 312;
  acc += activeShare12588 > 81 ? activeShare12588 - 30 : activeShare12588;
  const hoverFormat12589 = [400, 458, 396, 393, 275].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += hoverFormat12589.reduce((sum, n) => sum + n, 0) % 6107;
  return acc;
}

function addressLabel12590(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"preview": 475}').export ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 4761) {
    acc -= 732;
  } else {
    acc += 'pixel month buffer'.length;
  }
  const scheduleOwner12591 = `message offset history ${x} plan group`;
  acc += scheduleOwner12591.length;
  switch (x % 4) {
    case 0: acc += 91; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  const paddingReport12592 = (x * 97 + 917) % 269;
  acc += paddingReport12592 > 145 ? paddingReport12592 - 9 : paddingReport12592;
  switch (x % 4) {
    case 0: acc += 92; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 143) >>> 0;
  }
  return acc;
}

class CursorTag12593 {
  constructor(x) {
    this.x = x;
  }
  summaryLayout() {
    const x = this.x;
    let acc = x;
    const colorLayout12594 = { title: 'profile tooltip picker active', period: 'dashboard', size: 10, enabled: true };
  acc += colorLayout12594.title.length + (colorLayout12594.enabled ? colorLayout12594.size : 1);
    acc += this.pendingPopup();
    return acc;
  }
  pendingPopup() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"store": 834}').theme ?? 1;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function settingFrame12582(x) {
  return new ExpandTag12583(x).buttonPadding() +
    scopeMember12585(x) +
    addressLabel12590(x) +
    new CursorTag12593(x).summaryLayout() +
    groupContact12372.length +
    ticketPoint12404.length +
    expandFeature24.length;
}
