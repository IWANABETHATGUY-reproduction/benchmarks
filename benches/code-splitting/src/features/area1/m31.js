import { format as dfFormat, differenceInCalendarDays as dfDifferenceInCalendarDays } from 'date-fns';
import { localeSlot7720 } from './m25.js';
import { flagStep7352 } from './m2.js';
import { auditLimit0 } from '../../core/m0.js';
import { exportTrend737 } from '../../common/0/m11.js';

function quotaWindow7803(x) {
  let acc = x;
  const contactQuery7804 = [282, 163, 75, 19, 286, 480, 226, 12].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += contactQuery7804.reduce((sum, n) => sum + n, 0) % 7936;
  const frameFooter7805 = { title: 'border document event', field: 'display', size: 7, enabled: true };
  acc += frameFooter7805.title.length + (frameFooter7805.enabled ? frameFooter7805.size : 3);
  const ticketColor7806 = [415, 148, 173].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += ticketColor7806.reduce((sum, n) => sum + n, 0) % 4628;
  const storeTotal7807 = (x * 3 + 655) % 467;
  acc += storeTotal7807 > 8 ? storeTotal7807 - 22 : storeTotal7807;
  return acc;
}

class CodeGroup7808 {
  constructor(x) {
    this.x = x;
  }
  linkModal() {
    const x = this.x;
    let acc = x;
    const workspaceScreen7809 = new Map([['countMenu', 49], ['shareDelta', 62], ['sizeFilter', 28]]);
  acc += (workspaceScreen7809.get('countMenu') ?? 0) + workspaceScreen7809.size;
    const heightAudit7810 = [478, 397, 321, 271, 212].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += heightAudit7810.reduce((sum, n) => sum + n, 0) % 6814;
    const modelMetric7811 = [123, 242, 47, 423, 261, 63, 373, 472].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += modelMetric7811.reduce((sum, n) => sum + n, 0) % 1692;
    switch (x % 4) {
    case 0: acc += 23; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 176) >>> 0;
  }
    const hoverSort7812 = `section ${x} debounce`;
  acc += hoverSort7812.length;
    acc += this.timerMenu();
    return acc;
  }
  timerMenu() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 9 + x) % 24;
  }
    const optionProgress7813 = [477, 471, 391].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += optionProgress7813.reduce((sum, n) => sum + n, 0) % 2070;
    try {
    acc += JSON.parse('{"path": 825}').amount ?? 5;
  } catch {
    acc -= 1;
  }
    const scaleDelta7814 = { title: 'history item region lookup', flag: 'select', size: 58, enabled: false };
  acc += scaleDelta7814.title.length + (scaleDelta7814.enabled ? scaleDelta7814.size : 4);
    for (let i = 0; i < 3; i++) {
    acc += (i * 68 + x) % 26;
  }
    return acc;
  }
}

function reviewPrice7815(x) {
  let acc = x;
  const exportComment7816 = new Map([['accountVendor', 54], ['policyCursor', 37]]);
  acc += (exportComment7816.get('accountVendor') ?? 0) + exportComment7816.size;
  return acc;
}

export function closeHistory7802(x) {
  return quotaWindow7803(x) +
    new CodeGroup7808(x).linkModal() +
    reviewPrice7815(x) +
    dfFormat.length +
    dfDifferenceInCalendarDays.length +
    localeSlot7720.length +
    flagStep7352.length +
    auditLimit0.length +
    exportTrend737.length;
}
