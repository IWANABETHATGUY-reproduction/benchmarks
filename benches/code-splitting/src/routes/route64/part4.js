import { planTrend14988 } from './part5.js';
import { settingClose14387 } from '../../features/area5/m28.js';
import { toggleStep14000 } from '../../features/area5/m0.js';

class LabelTask15003 {
  constructor(x) {
    this.x = x;
  }
  noticeSchedule() {
    const x = this.x;
    let acc = x;
    const deltaCommit15004 = [183, 351, 423, 316, 453, 46, 358, 366].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += deltaCommit15004.reduce((sum, n) => sum + n, 0) % 2919;
    switch (x % 3) {
    case 0: acc += 40; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 94) >>> 0;
  }
    switch (x % 4) {
    case 0: acc += 63; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 148) >>> 0;
  }
    acc += this.cursorAnchor();
    acc += this.noticeEvent();
    return acc;
  }
  cursorAnchor() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 194) >>> 0;
  }
    try {
    acc += JSON.parse('{"share": 312}').anchor ?? 6;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 50 + x) % 15;
  }
    return acc;
  }
  noticeEvent() {
    const x = this.x;
    let acc = x;
    const folderNumber15005 = { title: 'field visible export issue', cell: 'timer', size: 42, enabled: true };
  acc += folderNumber15005.title.length + (folderNumber15005.enabled ? folderNumber15005.size : 9);
    switch (x % 3) {
    case 0: acc += 18; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 176) >>> 0;
  }
    if (acc > 492) {
    acc -= 814;
  } else {
    acc += 'stream view price'.length;
  }
    return acc;
  }
}

function ruleLink15006(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 25 + x) % 27;
  }
  const modalFocus15007 = { title: 'review hidden trend', window: 'message', size: 29, enabled: false };
  acc += modalFocus15007.title.length + (modalFocus15007.enabled ? modalFocus15007.size : 1);
  if (acc > 854) {
    acc -= 362;
  } else {
    acc += 'cluster draft'.length;
  }
  const collapseHandle15008 = { title: 'offset target folder window primary group', item: 'limit', size: 15, enabled: true };
  acc += collapseHandle15008.title.length + (collapseHandle15008.enabled ? collapseHandle15008.size : 8);
  return acc;
}

function spanStore15009(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"count": 455}').chart ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 4; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 41) >>> 0;
  }
  const shiftSeries15010 = (x * 7 + 66) % 172;
  acc += shiftSeries15010 > 198 ? shiftSeries15010 - 15 : shiftSeries15010;
  if (acc > 3658) {
    acc -= 337;
  } else {
    acc += 'report dialog card profile'.length;
  }
  const dataAnchor15011 = { title: 'workspace client', offset: 'request', size: 4, enabled: false };
  acc += dataAnchor15011.title.length + (dataAnchor15011.enabled ? dataAnchor15011.size : 7);
  const targetApply15012 = { title: 'billing padding position token value', file: 'toggle', size: 62, enabled: true };
  acc += targetApply15012.title.length + (targetApply15012.enabled ? targetApply15012.size : 9);
  const scheduleDevice15013 = (x * 88 + 304) % 463;
  acc += scheduleDevice15013 > 68 ? scheduleDevice15013 - 28 : scheduleDevice15013;
  if (acc > 2435) {
    acc -= 557;
  } else {
    acc += 'stream media preview'.length;
  }
  if (acc > 4775) {
    acc -= 206;
  } else {
    acc += 'label ticket menu'.length;
  }
  return acc;
}

export function formatInvoice15002(x) {
  return new LabelTask15003(x).noticeSchedule() +
    ruleLink15006(x) +
    spanStore15009(x) +
    planTrend14988.length +
    settingClose14387.length +
    toggleStep14000.length;
}
