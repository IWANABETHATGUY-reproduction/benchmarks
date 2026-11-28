import { eventCache13809 } from './part3.js';
import { trackSection12420 } from '../../features/area4/m3.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { handleRoute12550 } from '../../features/area4/m11.js';
import { trendTrend12692 } from '../../features/area4/m22.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { auditLimit0 } from '../../core/m0.js';

class CodeMode13829 {
  constructor(x) {
    this.x = x;
  }
  trackHandle() {
    const x = this.x;
    let acc = x;
    if (acc > 409) {
    acc -= 422;
  } else {
    acc += 'draft focus close'.length;
  }
    const vendorTrack13830 = (x * 62 + 410) % 160;
  acc += vendorTrack13830 > 148 ? vendorTrack13830 - 26 : vendorTrack13830;
    acc += this.planDetail();
    acc += this.sortStyle();
    return acc;
  }
  planDetail() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 63 + x) % 25;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 58 + x) % 30;
  }
    return acc;
  }
  sortStyle() {
    const x = this.x;
    let acc = x;
    if (acc > 1347) {
    acc -= 116;
  } else {
    acc += 'dialog config'.length;
  }
    try {
    acc += JSON.parse('{"scale": 238}').slot ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function amountBlock13831(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 52; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 199) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 6) >>> 0;
  }
  if (acc > 3594) {
    acc -= 228;
  } else {
    acc += 'popup device dialog hidden'.length;
  }
  const hiddenError13832 = `source hidden ${x} asset modal delta marker`;
  acc += hiddenError13832.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 25 + x) % 18;
  }
  if (acc > 4464) {
    acc -= 908;
  } else {
    acc += 'target'.length;
  }
  const noticeTarget13833 = [241, 266, 204, 105, 418, 194].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += noticeTarget13833.reduce((sum, n) => sum + n, 0) % 263;
  return acc;
}

function colorCategory13834(x) {
  let acc = x;
  const emailPicker13835 = `close ${x} asset score rule summary`;
  acc += emailPicker13835.length;
  switch (x % 5) {
    case 0: acc += 66; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 196) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 31;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 57 + x) % 24;
  }
  const pointTable13836 = [98, 133, 266, 286, 27, 453].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += pointTable13836.reduce((sum, n) => sum + n, 0) % 3506;
  const fieldDomain13837 = (x * 83 + 763) % 458;
  acc += fieldDomain13837 > 95 ? fieldDomain13837 - 14 : fieldDomain13837;
  const summaryCollapse13838 = `section ${x} session`;
  acc += summaryCollapse13838.length;
  return acc;
}

function policyBadge13839(x) {
  let acc = x;
  const policyCalendar13840 = [312, 353, 407].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += policyCalendar13840.reduce((sum, n) => sum + n, 0) % 9608;
  const optionHeight13841 = new Map([['linkDelete', 37], ['quotaVendor', 11]]);
  acc += (optionHeight13841.get('linkDelete') ?? 0) + optionHeight13841.size;
  try {
    acc += JSON.parse('{"expand": 159}').issue ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 717) {
    acc -= 211;
  } else {
    acc += 'email field active'.length;
  }
  const statusBilling13842 = { title: 'slot balance price customer', caption: 'filter', size: 49, enabled: true };
  acc += statusBilling13842.title.length + (statusBilling13842.enabled ? statusBilling13842.size : 4);
  for (let i = 0; i < 2; i++) {
    acc += (i * 6 + x) % 12;
  }
  return acc;
}

export function positionTicket13828(x) {
  return new CodeMode13829(x).trackHandle() +
    amountBlock13831(x) +
    colorCategory13834(x) +
    policyBadge13839(x) +
    eventCache13809.length +
    trackSection12420.length +
    groupContact12372.length +
    handleRoute12550.length +
    trendTrend12692.length +
    cartCategory631.length +
    auditLimit0.length;
}
