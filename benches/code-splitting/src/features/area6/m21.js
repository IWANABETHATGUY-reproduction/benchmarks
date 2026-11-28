import { dialogTheme15775 } from './m6.js';
import { pageEmail15718 } from './m1.js';
import { expandFeature24 } from '../../core/m2.js';
import { drawerMargin665 } from '../../common/0/m5.js';

class IssuePosition15991 {
  constructor(x) {
    this.x = x;
  }
  timerParent() {
    const x = this.x;
    let acc = x;
    const sourceIssue15992 = `member address ${x} detail view sample`;
  acc += sourceIssue15992.length;
    try {
    acc += JSON.parse('{"template": 148}').footer ?? 7;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 94; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 18) >>> 0;
  }
    const calendarModel15993 = { title: 'series report padding menu', bound: 'account', size: 57, enabled: true };
  acc += calendarModel15993.title.length + (calendarModel15993.enabled ? calendarModel15993.size : 4);
    acc += this.applyOwner();
    return acc;
  }
  applyOwner() {
    const x = this.x;
    let acc = x;
    if (acc > 2417) {
    acc -= 803;
  } else {
    acc += 'cell visible padding'.length;
  }
    const parentFeature15994 = (x * 27 + 842) % 254;
  acc += parentFeature15994 > 30 ? parentFeature15994 - 39 : parentFeature15994;
    const loaderCollapse15995 = [267, 306, 199, 309, 245, 306, 302, 418].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += loaderCollapse15995.reduce((sum, n) => sum + n, 0) % 7859;
    const orderSetting15996 = (x * 92 + 798) % 156;
  acc += orderSetting15996 > 86 ? orderSetting15996 - 4 : orderSetting15996;
    return acc;
  }
}

class ModelOrder15997 {
  constructor(x) {
    this.x = x;
  }
  tablePoint() {
    const x = this.x;
    let acc = x;
    const spanBilling15998 = [396, 373, 448].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += spanBilling15998.reduce((sum, n) => sum + n, 0) % 4163;
    acc += this.closeSheet();
    acc += this.entryItem();
    return acc;
  }
  closeSheet() {
    const x = this.x;
    let acc = x;
    const badgeGroup15999 = `hover ${x} active category column setting`;
  acc += badgeGroup15999.length;
    return acc;
  }
  entryItem() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 92) >>> 0;
  }
    return acc;
  }
}

export function heightCustomer15990(x) {
  return new IssuePosition15991(x).timerParent() +
    new ModelOrder15997(x).tablePoint() +
    dialogTheme15775.length +
    pageEmail15718.length +
    expandFeature24.length +
    drawerMargin665.length;
}
