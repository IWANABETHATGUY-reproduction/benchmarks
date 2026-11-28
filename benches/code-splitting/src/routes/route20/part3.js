import { modalMode8604 } from './part4.js';
import { windowStore7340 } from '../../features/area1/m1.js';
import { pendingColor7593 } from '../../features/area1/m16.js';
import { displayPath7361 } from '../../features/area1/m3.js';
import { scopeReview678 } from '../../common/0/m7.js';

function paddingVersion8617(x) {
  let acc = x;
  const dialogTeam8618 = { title: 'order account sort date', width: 'cancel', size: 1, enabled: true };
  acc += dialogTeam8618.title.length + (dialogTeam8618.enabled ? dialogTeam8618.size : 4);
  const calendarCollapse8619 = { title: 'delta upload section draft offset height', schedule: 'customer', size: 10, enabled: false };
  acc += calendarCollapse8619.title.length + (calendarCollapse8619.enabled ? calendarCollapse8619.size : 7);
  try {
    acc += JSON.parse('{"anchor": 402}').content ?? 5;
  } catch {
    acc -= 1;
  }
  const codeStatus8620 = { title: 'block loader label update config', address: 'child', size: 59, enabled: true };
  acc += codeStatus8620.title.length + (codeStatus8620.enabled ? codeStatus8620.size : 4);
  switch (x % 5) {
    case 0: acc += 28; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 156) >>> 0;
  }
  const optionSlot8621 = [452, 265, 381, 125].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += optionSlot8621.reduce((sum, n) => sum + n, 0) % 5400;
  const targetDashboard8622 = { title: 'batch select drawer', detail: 'menu', size: 50, enabled: false };
  acc += targetDashboard8622.title.length + (targetDashboard8622.enabled ? targetDashboard8622.size : 3);
  const scopeData8623 = new Map([['windowParam', 1], ['emailPath', 5]]);
  acc += (scopeData8623.get('windowParam') ?? 0) + scopeData8623.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 46 + x) % 7;
  }
  return acc;
}

class OffsetOwner8624 {
  constructor(x) {
    this.x = x;
  }
  detailRule() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"progress": 319}').block ?? 3;
  } catch {
    acc -= 1;
  }
    const tokenSummary8625 = (x * 82 + 793) % 476;
  acc += tokenSummary8625 > 123 ? tokenSummary8625 - 26 : tokenSummary8625;
    const dialogHistory8626 = { title: 'row task role quota request', toggle: 'score', size: 53, enabled: false };
  acc += dialogHistory8626.title.length + (dialogHistory8626.enabled ? dialogHistory8626.size : 7);
    acc += this.frameRole();
    return acc;
  }
  frameRole() {
    const x = this.x;
    let acc = x;
    const popupLayout8627 = [189, 384, 343].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += popupLayout8627.reduce((sum, n) => sum + n, 0) % 8677;
    const addressTable8628 = new Map([['sectionSlot', 73], ['invoiceScale', 39], ['trendLoader', 68], ['selectParam', 15]]);
  acc += (addressTable8628.get('sectionSlot') ?? 0) + addressTable8628.size;
    const ruleRow8629 = { title: 'period period option', result: 'workspace', size: 29, enabled: false };
  acc += ruleRow8629.title.length + (ruleRow8629.enabled ? ruleRow8629.size : 5);
    return acc;
  }
}

function versionCluster8630(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 5; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  if (acc > 2115) {
    acc -= 590;
  } else {
    acc += 'project total'.length;
  }
  const formatView8631 = `rate version ${x} popup thread caption document email`;
  acc += formatView8631.length;
  switch (x % 4) {
    case 0: acc += 48; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 250) >>> 0;
  }
  const localeFilter8632 = new Map([['quotaCalendar', 73], ['dateSlot', 90], ['positionTag', 81], ['projectHidden', 71]]);
  acc += (localeFilter8632.get('quotaCalendar') ?? 0) + localeFilter8632.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 30;
  }
  try {
    acc += JSON.parse('{"select": 763}').footer ?? 7;
  } catch {
    acc -= 1;
  }
  const drawerTimer8633 = `field layout column ${x} track`;
  acc += drawerTimer8633.length;
  return acc;
}

function captionGroup8634(x) {
  let acc = x;
  const scheduleBranch8635 = new Map([['cardLabel', 6], ['pickerTag', 39], ['statusSheet', 8], ['regionField', 45], ['flagRole', 78]]);
  acc += (scheduleBranch8635.get('cardLabel') ?? 0) + scheduleBranch8635.size;
  const captionOrder8636 = `template size badge ${x} plan date screen`;
  acc += captionOrder8636.length;
  const positionFile8637 = `title category tab date ${x} billing modal workspace preview`;
  acc += positionFile8637.length;
  const totalDetail8638 = `section schedule locale ${x} table screen rule event locale`;
  acc += totalDetail8638.length;
  switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 180) >>> 0;
  }
  return acc;
}

export function ratePicker8616(x) {
  return paddingVersion8617(x) +
    new OffsetOwner8624(x).detailRule() +
    versionCluster8630(x) +
    captionGroup8634(x) +
    modalMode8604.length +
    windowStore7340.length +
    pendingColor7593.length +
    displayPath7361.length +
    scopeReview678.length;
}
