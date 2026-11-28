import { iconRole22022 } from './part5.js';
import { paramStep21355 } from '../../features/area9/m8.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { toggleTarget21432 } from '../../features/area9/m13.js';
import { drawerMargin665 } from '../../common/0/m5.js';

function limitNotice22044(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 30;
  }
  const reportDrawer22045 = new Map([['formatFocus', 14], ['ticketPrice', 40]]);
  acc += (reportDrawer22045.get('formatFocus') ?? 0) + reportDrawer22045.size;
  if (acc > 3789) {
    acc -= 894;
  } else {
    acc += 'delete media'.length;
  }
  if (acc > 2034) {
    acc -= 885;
  } else {
    acc += 'lookup'.length;
  }
  const timerRegion22046 = `size chart zone picker ${x} hover period profile editor`;
  acc += timerRegion22046.length;
  return acc;
}

function quotaEvent22047(x) {
  let acc = x;
  const expandMargin22048 = { title: 'title customer shadow', input: 'track', size: 46, enabled: false };
  acc += expandMargin22048.title.length + (expandMargin22048.enabled ? expandMargin22048.size : 3);
  const modeDisplay22049 = new Map([['localeMerge', 92], ['borderStatus', 10]]);
  acc += (modeDisplay22049.get('localeMerge') ?? 0) + modeDisplay22049.size;
  try {
    acc += JSON.parse('{"zone": 994}').order ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 18;
  }
  const resultSort22050 = [57, 245, 100, 29, 338, 116, 8, 430].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += resultSort22050.reduce((sum, n) => sum + n, 0) % 2859;
  return acc;
}

function selectLink22051(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 3; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 9) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 80; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 248) >>> 0;
  }
  try {
    acc += JSON.parse('{"theme": 448}').amount ?? 4;
  } catch {
    acc -= 1;
  }
  const policyList22052 = `order ${x} scale document address margin block`;
  acc += policyList22052.length;
  switch (x % 5) {
    case 0: acc += 5; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 175) >>> 0;
  }
  try {
    acc += JSON.parse('{"rule": 881}').media ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 4; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 17) >>> 0;
  }
  const taskTotal22053 = (x * 73 + 246) % 363;
  acc += taskTotal22053 > 197 ? taskTotal22053 - 34 : taskTotal22053;
  return acc;
}

function billingEvent22054(x) {
  let acc = x;
  if (acc > 2949) {
    acc -= 918;
  } else {
    acc += 'draft audit entry drawer'.length;
  }
  return acc;
}

export function widthRole22043(x) {
  return limitNotice22044(x) +
    quotaEvent22047(x) +
    selectLink22051(x) +
    billingEvent22054(x) +
    iconRole22022.length +
    paramStep21355.length +
    categoryHeight21263.length +
    domainBadge21248.length +
    toggleTarget21432.length +
    drawerMargin665.length;
}
