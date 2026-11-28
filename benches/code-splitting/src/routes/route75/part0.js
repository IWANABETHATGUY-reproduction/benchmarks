import { versionDraft16731 } from './part1.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { cacheBound15772 } from '../../features/area6/m5.js';
import { displayPanel15742 } from '../../features/area6/m3.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { scheduleEditor116 } from '../../core/m6.js';

function indexOffset16750(x) {
  let acc = x;
  if (acc > 2990) {
    acc -= 137;
  } else {
    acc += 'expand export link document'.length;
  }
  const optionAddress16751 = new Map([['invoicePrimary', 81], ['modeLink', 92], ['roleColor', 88], ['slotDelta', 72]]);
  acc += (optionAddress16751.get('invoicePrimary') ?? 0) + optionAddress16751.size;
  const customerLayout16752 = { title: 'size thread visible feature option', display: 'setting', size: 45, enabled: true };
  acc += customerLayout16752.title.length + (customerLayout16752.enabled ? customerLayout16752.size : 3);
  switch (x % 5) {
    case 0: acc += 56; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 39) >>> 0;
  }
  const drawerTrend16753 = new Map([['bannerZone', 65], ['shiftEmail', 71], ['ownerPolicy', 86], ['displayDelta', 61]]);
  acc += (drawerTrend16753.get('bannerZone') ?? 0) + drawerTrend16753.size;
  try {
    acc += JSON.parse('{"layout": 764}').thread ?? 7;
  } catch {
    acc -= 1;
  }
  const loaderCount16754 = `padding display ${x} address sort`;
  acc += loaderCount16754.length;
  const branchSize16755 = `pending ${x} parent account update row point`;
  acc += branchSize16755.length;
  if (acc > 900) {
    acc -= 536;
  } else {
    acc += 'loader payment'.length;
  }
  return acc;
}

class ScoreTheme16756 {
  constructor(x) {
    this.x = x;
  }
  popupProfile() {
    const x = this.x;
    let acc = x;
    const windowBorder16757 = (x * 83 + 572) % 313;
  acc += windowBorder16757 > 178 ? windowBorder16757 - 35 : windowBorder16757;
    const countSeries16758 = { title: 'client child edge loader popup result', group: 'project', size: 37, enabled: true };
  acc += countSeries16758.title.length + (countSeries16758.enabled ? countSeries16758.size : 9);
    try {
    acc += JSON.parse('{"store": 537}').path ?? 8;
  } catch {
    acc -= 1;
  }
    acc += this.offsetPayment();
    acc += this.accountColor();
    return acc;
  }
  offsetPayment() {
    const x = this.x;
    let acc = x;
    if (acc > 2028) {
    acc -= 260;
  } else {
    acc += 'slot primary hover'.length;
  }
    switch (x % 4) {
    case 0: acc += 25; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 189) >>> 0;
  }
    try {
    acc += JSON.parse('{"shift": 947}').action ?? 1;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  accountColor() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 30;
  }
    const numberOwner16759 = [383, 400, 162, 124, 318, 98].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += numberOwner16759.reduce((sum, n) => sum + n, 0) % 3912;
    const progressUpload16760 = (x * 92 + 709) % 277;
  acc += progressUpload16760 > 185 ? progressUpload16760 - 38 : progressUpload16760;
    return acc;
  }
}

function totalDelete16761(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"query": 11}').branch ?? 9;
  } catch {
    acc -= 1;
  }
  const tooltipData16762 = `policy group error popup ${x} cell owner`;
  acc += tooltipData16762.length;
  const popupValue16763 = `price marker detail mode ${x} shift sheet comment policy visible`;
  acc += popupValue16763.length;
  if (acc > 2645) {
    acc -= 656;
  } else {
    acc += 'position'.length;
  }
  switch (x % 3) {
    case 0: acc += 62; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 147) >>> 0;
  }
  if (acc > 679) {
    acc -= 408;
  } else {
    acc += 'buffer metric city'.length;
  }
  return acc;
}

function deviceRecord16764(x) {
  let acc = x;
  const toggleHeight16765 = (x * 71 + 33) % 83;
  acc += toggleHeight16765 > 127 ? toggleHeight16765 - 22 : toggleHeight16765;
  try {
    acc += JSON.parse('{"region": 148}').parent ?? 4;
  } catch {
    acc -= 1;
  }
  const editorTooltip16766 = new Map([['positionTotal', 47], ['popupPolicy', 29], ['commitVendor', 66]]);
  acc += (editorTooltip16766.get('positionTotal') ?? 0) + editorTooltip16766.size;
  const styleMedia16767 = [42, 284, 259].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += styleMedia16767.reduce((sum, n) => sum + n, 0) % 3875;
  const branchField16768 = new Map([['applyItem', 32], ['borderField', 95]]);
  acc += (branchField16768.get('applyItem') ?? 0) + branchField16768.size;
  try {
    acc += JSON.parse('{"session": 265}').frame ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 4935) {
    acc -= 933;
  } else {
    acc += 'button block'.length;
  }
  try {
    acc += JSON.parse('{"width": 122}').edge ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function queryPending16749(x) {
  return indexOffset16750(x) +
    new ScoreTheme16756(x).popupProfile() +
    totalDelete16761(x) +
    deviceRecord16764(x) +
    versionDraft16731.length +
    noticeStatus15708.length +
    cacheBound15772.length +
    displayPanel15742.length +
    cartCategory631.length +
    scheduleEditor116.length;
}
