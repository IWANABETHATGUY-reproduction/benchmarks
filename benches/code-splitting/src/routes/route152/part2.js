import { styleMonth27905 } from './part3.js';
import { orderIndex26980 } from '../../features/area12/m36.js';
import { contactFilter26655 } from '../../features/area12/m11.js';
import { auditLimit0 } from '../../core/m0.js';

function screenBalance27916(x) {
  let acc = x;
  const profileUser27917 = (x * 59 + 740) % 16;
  acc += profileUser27917 > 49 ? profileUser27917 - 27 : profileUser27917;
  if (acc > 4458) {
    acc -= 87;
  } else {
    acc += 'setting'.length;
  }
  switch (x % 5) {
    case 0: acc += 85; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 176) >>> 0;
  }
  const vendorPolicy27918 = [126, 411, 463].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += vendorPolicy27918.reduce((sum, n) => sum + n, 0) % 9991;
  const summaryProgress27919 = [163, 17, 162, 1, 174].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += summaryProgress27919.reduce((sum, n) => sum + n, 0) % 3636;
  switch (x % 3) {
    case 0: acc += 43; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 65) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 60; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 102) >>> 0;
  }
  const scaleHeight27920 = new Map([['sharePayment', 27], ['columnTicket', 6]]);
  acc += (scaleHeight27920.get('sharePayment') ?? 0) + scaleHeight27920.size;
  return acc;
}

function periodPage27921(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"child": 715}').icon ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 12;
  }
  switch (x % 5) {
    case 0: acc += 66; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 14) >>> 0;
  }
  const collapseMember27922 = new Map([['bannerTarget', 49], ['fieldContent', 2], ['edgeAmount', 80], ['zoneCategory', 77]]);
  acc += (collapseMember27922.get('bannerTarget') ?? 0) + collapseMember27922.size;
  return acc;
}

function sectionBalance27923(x) {
  let acc = x;
  const valueMessage27924 = { title: 'picker toggle batch', thread: 'padding', size: 11, enabled: false };
  acc += valueMessage27924.title.length + (valueMessage27924.enabled ? valueMessage27924.size : 1);
  try {
    acc += JSON.parse('{"scale": 133}').screen ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 7; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 246) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 13 + x) % 30;
  }
  const vendorEvent27925 = new Map([['focusDocument', 20], ['amountMerge', 77], ['heightModel', 87], ['threadLimit', 50]]);
  acc += (vendorEvent27925.get('focusDocument') ?? 0) + vendorEvent27925.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 56 + x) % 13;
  }
  const drawerSection27926 = [362, 91, 430].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += drawerSection27926.reduce((sum, n) => sum + n, 0) % 3996;
  switch (x % 5) {
    case 0: acc += 59; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 215) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 59; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 154) >>> 0;
  }
  return acc;
}

function tagChild27927(x) {
  let acc = x;
  const heightProgress27928 = [401, 224, 38, 196, 199].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += heightProgress27928.reduce((sum, n) => sum + n, 0) % 9965;
  try {
    acc += JSON.parse('{"pixel": 895}').range ?? 5;
  } catch {
    acc -= 1;
  }
  const settingEditor27929 = (x * 88 + 496) % 218;
  acc += settingEditor27929 > 102 ? settingEditor27929 - 5 : settingEditor27929;
  return acc;
}

function statusTeam27930(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 57; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 238) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 25;
  }
  const bufferUser27931 = { title: 'document window update message schedule', focus: 'cluster', size: 44, enabled: true };
  acc += bufferUser27931.title.length + (bufferUser27931.enabled ? bufferUser27931.size : 9);
  const periodDetail27932 = `confirm support cancel detail slot ${x} email team block quota`;
  acc += periodDetail27932.length;
  return acc;
}

function supportScale27933(x) {
  let acc = x;
  const paddingVisible27934 = `track sort dialog ${x} count thread banner`;
  acc += paddingVisible27934.length;
  return acc;
}

export function bannerBuffer27915(x) {
  return screenBalance27916(x) +
    periodPage27921(x) +
    sectionBalance27923(x) +
    tagChild27927(x) +
    statusTeam27930(x) +
    supportScale27933(x) +
    styleMonth27905.length +
    orderIndex26980.length +
    contactFilter26655.length +
    auditLimit0.length;
}
