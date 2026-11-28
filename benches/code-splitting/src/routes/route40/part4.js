import { branchSession11561 } from './part5.js';
import { contextDrawer10730 } from '../../features/area3/m7.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { pathBorder10606 } from '../../features/area3/m3.js';
import { groupItem11173 } from '../../features/area3/m33.js';
import { totalUpload640 } from '../../common/0/m1.js';

function pickerShadow11601(x) {
  let acc = x;
  const targetCalendar11602 = (x * 77 + 720) % 402;
  acc += targetCalendar11602 > 73 ? targetCalendar11602 - 31 : targetCalendar11602;
  const searchIssue11603 = { title: 'event schedule', span: 'merge', size: 53, enabled: false };
  acc += searchIssue11603.title.length + (searchIssue11603.enabled ? searchIssue11603.size : 8);
  try {
    acc += JSON.parse('{"bound": 963}').feature ?? 4;
  } catch {
    acc -= 1;
  }
  const bannerLayout11604 = { title: 'search task', picker: 'feature', size: 64, enabled: true };
  acc += bannerLayout11604.title.length + (bannerLayout11604.enabled ? bannerLayout11604.size : 2);
  const shiftPicker11605 = (x * 89 + 797) % 228;
  acc += shiftPicker11605 > 41 ? shiftPicker11605 - 24 : shiftPicker11605;
  const localeVisible11606 = [272, 383, 67].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += localeVisible11606.reduce((sum, n) => sum + n, 0) % 7689;
  const commitTable11607 = `banner ${x} row collapse`;
  acc += commitTable11607.length;
  if (acc > 1140) {
    acc -= 392;
  } else {
    acc += 'anchor media'.length;
  }
  return acc;
}

class ThreadChannel11608 {
  constructor(x) {
    this.x = x;
  }
  deltaTotal() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 62; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 253) >>> 0;
  }
    acc += this.viewUpdate();
    acc += this.collapsePayment();
    return acc;
  }
  viewUpdate() {
    const x = this.x;
    let acc = x;
    const rangeFlag11609 = [372, 190, 225, 21].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += rangeFlag11609.reduce((sum, n) => sum + n, 0) % 1591;
    return acc;
  }
  collapsePayment() {
    const x = this.x;
    let acc = x;
    const limitEdge11610 = [468, 482, 491, 64, 315, 164].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += limitEdge11610.reduce((sum, n) => sum + n, 0) % 1583;
    return acc;
  }
}

export function invoiceRoute11600(x) {
  return pickerShadow11601(x) +
    new ThreadChannel11608(x).deltaTotal() +
    branchSession11561.length +
    contextDrawer10730.length +
    confirmBatch10578.length +
    pathBorder10606.length +
    groupItem11173.length +
    totalUpload640.length;
}
