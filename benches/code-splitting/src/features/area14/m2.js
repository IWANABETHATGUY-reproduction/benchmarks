import { dialogTooltip29882 } from './m0.js';
import { calendarDate560 } from '../../core/m37.js';

function pointCart29913(x) {
  let acc = x;
  const targetFile29914 = { title: 'role icon', progress: 'column', size: 43, enabled: false };
  acc += targetFile29914.title.length + (targetFile29914.enabled ? targetFile29914.size : 9);
  const quotaCancel29915 = `content close ${x} primary`;
  acc += quotaCancel29915.length;
  try {
    acc += JSON.parse('{"option": 111}').display ?? 6;
  } catch {
    acc -= 1;
  }
  const listMedia29916 = (x * 81 + 471) % 92;
  acc += listMedia29916 > 92 ? listMedia29916 - 7 : listMedia29916;
  const cartMenu29917 = (x * 72 + 367) % 179;
  acc += cartMenu29917 > 132 ? cartMenu29917 - 25 : cartMenu29917;
  return acc;
}

function ruleLocale29918(x) {
  let acc = x;
  const amountCancel29919 = { title: 'region detail', icon: 'notice', size: 41, enabled: false };
  acc += amountCancel29919.title.length + (amountCancel29919.enabled ? amountCancel29919.size : 7);
  for (let i = 0; i < 3; i++) {
    acc += (i * 25 + x) % 17;
  }
  const amountView29920 = [461, 59, 299, 270, 473, 94].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += amountView29920.reduce((sum, n) => sum + n, 0) % 8447;
  try {
    acc += JSON.parse('{"timer": 27}').picker ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"count": 316}').notice ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 57; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 117) >>> 0;
  }
  const periodList29921 = [49, 81, 304, 162].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += periodList29921.reduce((sum, n) => sum + n, 0) % 8403;
  for (let i = 0; i < 4; i++) {
    acc += (i * 5 + x) % 28;
  }
  return acc;
}

function sortFlag29922(x) {
  let acc = x;
  const groupSlot29923 = new Map([['totalInput', 11], ['policyCart', 74]]);
  acc += (groupSlot29923.get('totalInput') ?? 0) + groupSlot29923.size;
  switch (x % 5) {
    case 0: acc += 56; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  const screenBilling29924 = { title: 'report padding result', hover: 'lookup', size: 49, enabled: true };
  acc += screenBilling29924.title.length + (screenBilling29924.enabled ? screenBilling29924.size : 2);
  const sizeCollapse29925 = { title: 'check rule billing review', flag: 'row', size: 50, enabled: false };
  acc += sizeCollapse29925.title.length + (sizeCollapse29925.enabled ? sizeCollapse29925.size : 9);
  return acc;
}

export function anchorZone29912(x) {
  return pointCart29913(x) +
    ruleLocale29918(x) +
    sortFlag29922(x) +
    dialogTooltip29882.length +
    calendarDate560.length;
}
