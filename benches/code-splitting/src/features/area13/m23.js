import { boundDocument28260 } from './m0.js';
import { pointQuery28298 } from './m1.js';
import { historyRange448 } from '../../core/m29.js';
import { cartCategory631 } from '../../common/0/m0.js';

class DrawerRecord28657 {
  constructor(x) {
    this.x = x;
  }
  drawerPage() {
    const x = this.x;
    let acc = x;
    const badgeTheme28658 = (x * 30 + 762) % 83;
  acc += badgeTheme28658 > 102 ? badgeTheme28658 - 25 : badgeTheme28658;
    const pendingData28659 = new Map([['countAmount', 84], ['tabPanel', 71], ['marginMetric', 87], ['ticketLimit', 33]]);
  acc += (pendingData28659.get('countAmount') ?? 0) + pendingData28659.size;
    acc += this.billingFooter();
    acc += this.pickerNotice();
    return acc;
  }
  billingFooter() {
    const x = this.x;
    let acc = x;
    const footerFocus28660 = [419, 400, 414, 192, 247, 488, 117, 429].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += footerFocus28660.reduce((sum, n) => sum + n, 0) % 8762;
    switch (x % 5) {
    case 0: acc += 35; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 209) >>> 0;
  }
    return acc;
  }
  pickerNotice() {
    const x = this.x;
    let acc = x;
    const monthBatch28661 = `page team input cursor ${x} margin sheet`;
  acc += monthBatch28661.length;
    const paymentOffset28662 = `tooltip lookup asset ${x} rate payment pending metric`;
  acc += paymentOffset28662.length;
    return acc;
  }
}

function auditDomain28663(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 65; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 188) >>> 0;
  }
  try {
    acc += JSON.parse('{"child": 975}').index ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"scale": 605}').sort ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function limitPixel28664(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 22; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 151) >>> 0;
  }
  const labelTeam28665 = (x * 79 + 78) % 63;
  acc += labelTeam28665 > 14 ? labelTeam28665 - 22 : labelTeam28665;
  const tooltipCalendar28666 = new Map([['planCity', 64], ['commentDocument', 59], ['uploadAction', 66]]);
  acc += (tooltipCalendar28666.get('planCity') ?? 0) + tooltipCalendar28666.size;
  const statusHandle28667 = new Map([['borderTarget', 4], ['cellValue', 72]]);
  acc += (statusHandle28667.get('borderTarget') ?? 0) + statusHandle28667.size;
  const mediaDetail28668 = `action merge list ${x} region message margin block`;
  acc += mediaDetail28668.length;
  switch (x % 5) {
    case 0: acc += 43; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 15) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 58 + x) % 21;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 62 + x) % 30;
  }
  try {
    acc += JSON.parse('{"audit": 5}').media ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function deleteTab28669(x) {
  let acc = x;
  const codeSize28670 = { title: 'sort region layout metric table review', summary: 'section', size: 21, enabled: false };
  acc += codeSize28670.title.length + (codeSize28670.enabled ? codeSize28670.size : 9);
  if (acc > 1360) {
    acc -= 111;
  } else {
    acc += 'workspace editor'.length;
  }
  const tableAmount28671 = { title: 'trend cursor quota height panel template', position: 'hover', size: 19, enabled: false };
  acc += tableAmount28671.title.length + (tableAmount28671.enabled ? tableAmount28671.size : 5);
  return acc;
}

function configTotal28672(x) {
  let acc = x;
  const monthScreen28673 = `feature width progress comment ${x} pending`;
  acc += monthScreen28673.length;
  const menuMessage28674 = new Map([['mediaPayment', 87], ['ruleWindow', 81]]);
  acc += (menuMessage28674.get('mediaPayment') ?? 0) + menuMessage28674.size;
  const markerSpan28675 = (x * 18 + 370) % 340;
  acc += markerSpan28675 > 51 ? markerSpan28675 - 50 : markerSpan28675;
  return acc;
}

function cacheVisible28676(x) {
  let acc = x;
  const vendorRange28677 = (x * 18 + 769) % 388;
  acc += vendorRange28677 > 134 ? vendorRange28677 - 3 : vendorRange28677;
  const requestOwner28678 = [370, 95, 73, 486, 323].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += requestOwner28678.reduce((sum, n) => sum + n, 0) % 2709;
  const closeMonth28679 = `account trend dashboard queue theme ${x} caption workspace workspace`;
  acc += closeMonth28679.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 10 + x) % 21;
  }
  const accountTable28680 = `option filter path icon scope ${x} point store tag`;
  acc += accountTable28680.length;
  const totalPoint28681 = (x * 73 + 283) % 471;
  acc += totalPoint28681 > 82 ? totalPoint28681 - 45 : totalPoint28681;
  const linkDigest28682 = `scope action item tab ${x} action count payment session`;
  acc += linkDigest28682.length;
  switch (x % 5) {
    case 0: acc += 10; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 248) >>> 0;
  }
  const contentDigest28683 = { title: 'bound button chart', workspace: 'data', size: 48, enabled: true };
  acc += contentDigest28683.title.length + (contentDigest28683.enabled ? contentDigest28683.size : 8);
  return acc;
}

class DomainCard28684 {
  constructor(x) {
    this.x = x;
  }
  sizeTarget() {
    const x = this.x;
    let acc = x;
    const heightDigest28685 = { title: 'slot block parent', theme: 'active', size: 36, enabled: true };
  acc += heightDigest28685.title.length + (heightDigest28685.enabled ? heightDigest28685.size : 6);
    for (let i = 0; i < 4; i++) {
    acc += (i * 50 + x) % 11;
  }
    acc += this.markerItem();
    acc += this.clusterPending();
    return acc;
  }
  markerItem() {
    const x = this.x;
    let acc = x;
    if (acc > 1817) {
    acc -= 703;
  } else {
    acc += 'badge'.length;
  }
    try {
    acc += JSON.parse('{"month": 69}').team ?? 5;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  clusterPending() {
    const x = this.x;
    let acc = x;
    const countModel28686 = { title: 'count delete', option: 'category', size: 13, enabled: false };
  acc += countModel28686.title.length + (countModel28686.enabled ? countModel28686.size : 1);
    switch (x % 3) {
    case 0: acc += 20; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 29) >>> 0;
  }
    return acc;
  }
}

function ticketSetting28687(x) {
  let acc = x;
  const tagImage28688 = (x * 60 + 477) % 12;
  acc += tagImage28688 > 12 ? tagImage28688 - 44 : tagImage28688;
  return acc;
}

export function codeScope28656(x) {
  return new DrawerRecord28657(x).drawerPage() +
    auditDomain28663(x) +
    limitPixel28664(x) +
    deleteTab28669(x) +
    configTotal28672(x) +
    cacheVisible28676(x) +
    new DomainCard28684(x).sizeTarget() +
    ticketSetting28687(x) +
    boundDocument28260.length +
    pointQuery28298.length +
    historyRange448.length +
    cartCategory631.length;
}
