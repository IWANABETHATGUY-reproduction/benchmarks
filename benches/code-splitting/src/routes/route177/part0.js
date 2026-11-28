import { childSection31385 } from './part1.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { filterChart29888 } from '../../features/area14/m1.js';
import { requestEvent30057 } from '../../features/area14/m13.js';
import { categoryDate30205 } from '../../features/area14/m25.js';
import { numberBilling1240 } from '../../common/0/m45.js';
import { folderAsset587 } from '../../core/m38.js';

class PointFormat31394 {
  constructor(x) {
    this.x = x;
  }
  versionLocale() {
    const x = this.x;
    let acc = x;
    const errorRule31395 = `card item ${x} category expand metric`;
  acc += errorRule31395.length;
    switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 205) >>> 0;
  }
    acc += this.frameContent();
    acc += this.loaderDraft();
    return acc;
  }
  frameContent() {
    const x = this.x;
    let acc = x;
    const uploadEvent31396 = `quota report ${x} detail height active`;
  acc += uploadEvent31396.length;
    for (let i = 0; i < 2; i++) {
    acc += (i * 6 + x) % 18;
  }
    return acc;
  }
  loaderDraft() {
    const x = this.x;
    let acc = x;
    const scheduleWorkspace31397 = [358, 398, 148, 138, 202].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += scheduleWorkspace31397.reduce((sum, n) => sum + n, 0) % 4657;
    const linkPixel31398 = new Map([['userCalendar', 17], ['toggleCart', 18], ['localeExpand', 87], ['toggleModal', 92]]);
  acc += (linkPixel31398.get('userCalendar') ?? 0) + linkPixel31398.size;
    return acc;
  }
}

function flagProject31399(x) {
  let acc = x;
  const debounceList31400 = (x * 95 + 272) % 74;
  acc += debounceList31400 > 86 ? debounceList31400 - 41 : debounceList31400;
  if (acc > 807) {
    acc -= 586;
  } else {
    acc += 'button export target'.length;
  }
  try {
    acc += JSON.parse('{"balance": 471}').client ?? 4;
  } catch {
    acc -= 1;
  }
  const dashboardFooter31401 = (x * 26 + 87) % 89;
  acc += dashboardFooter31401 > 14 ? dashboardFooter31401 - 2 : dashboardFooter31401;
  switch (x % 3) {
    case 0: acc += 41; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 235) >>> 0;
  }
  const groupDebounce31402 = (x * 69 + 425) % 121;
  acc += groupDebounce31402 > 174 ? groupDebounce31402 - 11 : groupDebounce31402;
  switch (x % 4) {
    case 0: acc += 15; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 135) >>> 0;
  }
  const requestVendor31403 = { title: 'user layout table metric ticket', rule: 'history', size: 40, enabled: true };
  acc += requestVendor31403.title.length + (requestVendor31403.enabled ? requestVendor31403.size : 8);
  switch (x % 3) {
    case 0: acc += 40; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 213) >>> 0;
  }
  return acc;
}

function balanceEditor31404(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 95; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 176) >>> 0;
  }
  const regionTeam31405 = { title: 'quota toggle action debounce section editor', window: 'action', size: 9, enabled: false };
  acc += regionTeam31405.title.length + (regionTeam31405.enabled ? regionTeam31405.size : 5);
  switch (x % 3) {
    case 0: acc += 30; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 232) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 37 + x) % 16;
  }
  const contextError31406 = new Map([['pointModel', 49], ['rangeDetail', 84], ['ticketStep', 10], ['imageMetric', 17]]);
  acc += (contextError31406.get('pointModel') ?? 0) + contextError31406.size;
  return acc;
}

function colorStream31407(x) {
  let acc = x;
  const selectDate31408 = (x * 95 + 387) % 95;
  acc += selectDate31408 > 92 ? selectDate31408 - 17 : selectDate31408;
  const cellContact31409 = [438, 425, 461, 323, 2, 334, 364].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += cellContact31409.reduce((sum, n) => sum + n, 0) % 2041;
  for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 27;
  }
  return acc;
}

export function billingRecord31393(x) {
  return new PointFormat31394(x).versionLocale() +
    flagProject31399(x) +
    balanceEditor31404(x) +
    colorStream31407(x) +
    childSection31385.length +
    dialogTooltip29882.length +
    filterChart29888.length +
    requestEvent30057.length +
    categoryDate30205.length +
    numberBilling1240.length +
    folderAsset587.length;
}
