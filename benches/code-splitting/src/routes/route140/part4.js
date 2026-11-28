import { menuBlock26043 } from './part5.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { tokenWindow24824 } from '../../features/area11/m11.js';
import { edgeTemplate25147 } from '../../features/area11/m33.js';
import { dataRegion858 } from '../../common/0/m18.js';
import { auditLimit0 } from '../../core/m0.js';

function contactShift26052(x) {
  let acc = x;
  const entryOwner26053 = (x * 20 + 341) % 413;
  acc += entryOwner26053 > 35 ? entryOwner26053 - 37 : entryOwner26053;
  const valueTooltip26054 = new Map([['slotModel', 42], ['blockDrawer', 35], ['localeCalendar', 65]]);
  acc += (valueTooltip26054.get('slotModel') ?? 0) + valueTooltip26054.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 19;
  }
  const auditImage26055 = { title: 'progress picker picker parent city', calendar: 'tag', size: 39, enabled: true };
  acc += auditImage26055.title.length + (auditImage26055.enabled ? auditImage26055.size : 9);
  if (acc > 3895) {
    acc -= 433;
  } else {
    acc += 'thread'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 44 + x) % 19;
  }
  const paymentEdge26056 = (x * 78 + 531) % 179;
  acc += paymentEdge26056 > 43 ? paymentEdge26056 - 15 : paymentEdge26056;
  try {
    acc += JSON.parse('{"button": 922}').dashboard ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"column": 60}').buffer ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function teamMetric26057(x) {
  let acc = x;
  const popupModal26058 = `window theme pending ${x} menu title index`;
  acc += popupModal26058.length;
  switch (x % 3) {
    case 0: acc += 6; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  const tagPoint26059 = new Map([['projectHandle', 12], ['pickerRegion', 42], ['frameField', 63], ['uploadFlag', 83]]);
  acc += (tagPoint26059.get('projectHandle') ?? 0) + tagPoint26059.size;
  return acc;
}

function codeQueue26060(x) {
  let acc = x;
  const entryProgress26061 = `config ${x} hidden issue`;
  acc += entryProgress26061.length;
  const popupOwner26062 = `pending icon ${x} asset cell`;
  acc += popupOwner26062.length;
  if (acc > 1797) {
    acc -= 556;
  } else {
    acc += 'account card'.length;
  }
  const countLoader26063 = [325, 134, 220].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += countLoader26063.reduce((sum, n) => sum + n, 0) % 709;
  if (acc > 2762) {
    acc -= 230;
  } else {
    acc += 'upload ticket'.length;
  }
  if (acc > 3730) {
    acc -= 388;
  } else {
    acc += 'cart label check'.length;
  }
  return acc;
}

function rolePosition26064(x) {
  let acc = x;
  if (acc > 2390) {
    acc -= 131;
  } else {
    acc += 'row notice context'.length;
  }
  try {
    acc += JSON.parse('{"chart": 615}').primary ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 80; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 218) >>> 0;
  }
  const focusPrice26065 = (x * 37 + 359) % 114;
  acc += focusPrice26065 > 79 ? focusPrice26065 - 13 : focusPrice26065;
  switch (x % 3) {
    case 0: acc += 73; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 255) >>> 0;
  }
  return acc;
}

class RoleToggle26066 {
  constructor(x) {
    this.x = x;
  }
  zoneFeature() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 13 + x) % 10;
  }
    switch (x % 5) {
    case 0: acc += 7; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 12) >>> 0;
  }
    acc += this.customerQueue();
    acc += this.reviewCluster();
    return acc;
  }
  customerQueue() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"pixel": 523}').width ?? 5;
  } catch {
    acc -= 1;
  }
    const mediaTitle26067 = new Map([['pathClose', 51], ['accountToken', 33]]);
  acc += (mediaTitle26067.get('pathClose') ?? 0) + mediaTitle26067.size;
    return acc;
  }
  reviewCluster() {
    const x = this.x;
    let acc = x;
    const focusHeader26068 = (x * 42 + 61) % 40;
  acc += focusHeader26068 > 163 ? focusHeader26068 - 10 : focusHeader26068;
    const shiftCaption26069 = (x * 72 + 3) % 221;
  acc += shiftCaption26069 > 80 ? shiftCaption26069 - 41 : shiftCaption26069;
    return acc;
  }
}

function badgeShift26070(x) {
  let acc = x;
  const captionToken26071 = new Map([['issueProgress', 88], ['updatePrimary', 75], ['sessionCard', 0]]);
  acc += (captionToken26071.get('issueProgress') ?? 0) + captionToken26071.size;
  const lookupPath26072 = `group position button quota token ${x} customer footer focus cart issue`;
  acc += lookupPath26072.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 72 + x) % 23;
  }
  return acc;
}

export function screenRegion26051(x) {
  return contactShift26052(x) +
    teamMetric26057(x) +
    codeQueue26060(x) +
    rolePosition26064(x) +
    new RoleToggle26066(x).zoneFeature() +
    badgeShift26070(x) +
    menuBlock26043.length +
    taskQuota24627.length +
    tokenWindow24824.length +
    edgeTemplate25147.length +
    dataRegion858.length +
    auditLimit0.length;
}
