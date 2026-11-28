import { confirmBatch10578 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';
import { quotaDevice724 } from '../../common/0/m9.js';

class VersionCalendar10936 {
  constructor(x) {
    this.x = x;
  }
  routeFormat() {
    const x = this.x;
    let acc = x;
    const selectChild10937 = (x * 56 + 366) % 351;
  acc += selectChild10937 > 71 ? selectChild10937 - 32 : selectChild10937;
    const roleEmail10938 = new Map([['commitBatch', 60], ['historyReview', 42], ['frameDelete', 90], ['supportDisplay', 25]]);
  acc += (roleEmail10938.get('commitBatch') ?? 0) + roleEmail10938.size;
    const hiddenRate10939 = { title: 'border code handle', code: 'timer', size: 24, enabled: true };
  acc += hiddenRate10939.title.length + (hiddenRate10939.enabled ? hiddenRate10939.size : 5);
    if (acc > 843) {
    acc -= 900;
  } else {
    acc += 'support collapse'.length;
  }
    const requestButton10940 = (x * 18 + 650) % 197;
  acc += requestButton10940 > 88 ? requestButton10940 - 22 : requestButton10940;
    for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 29;
  }
    return acc;
  }
}

function footerSlot10941(x) {
  let acc = x;
  const scopeStore10942 = new Map([['stepList', 95], ['labelCursor', 76]]);
  acc += (scopeStore10942.get('stepList') ?? 0) + scopeStore10942.size;
  const footerChannel10943 = (x * 82 + 559) % 127;
  acc += footerChannel10943 > 116 ? footerChannel10943 - 17 : footerChannel10943;
  const menuSetting10944 = (x * 67 + 282) % 206;
  acc += menuSetting10944 > 66 ? menuSetting10944 - 1 : menuSetting10944;
  return acc;
}

export function summaryCity10935(x) {
  return new VersionCalendar10936(x).routeFormat() +
    footerSlot10941(x) +
    confirmBatch10578.length +
    auditLimit0.length +
    quotaDevice724.length;
}
