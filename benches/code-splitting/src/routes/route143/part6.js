import { taskQuota24627 } from '../../features/area11/m0.js';
import { mergePixel25120 } from '../../features/area11/m31.js';
import { settingSearch24966 } from '../../features/area11/m21.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { sizeCell8 } from '../../core/m1.js';

function labelSheet26324(x) {
  let acc = x;
  const draftChild26325 = [388, 145, 432, 122, 103, 154].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += draftChild26325.reduce((sum, n) => sum + n, 0) % 5830;
  const billingNumber26326 = { title: 'series shadow', period: 'view', size: 8, enabled: false };
  acc += billingNumber26326.title.length + (billingNumber26326.enabled ? billingNumber26326.size : 3);
  try {
    acc += JSON.parse('{"value": 506}').audit ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 31; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 23) >>> 0;
  }
  if (acc > 3394) {
    acc -= 140;
  } else {
    acc += 'rate marker'.length;
  }
  return acc;
}

function footerScreen26327(x) {
  let acc = x;
  const sortParam26328 = (x * 59 + 376) % 469;
  acc += sortParam26328 > 28 ? sortParam26328 - 12 : sortParam26328;
  return acc;
}

export function optionMarker26323(x) {
  return labelSheet26324(x) +
    footerScreen26327(x) +
    taskQuota24627.length +
    mergePixel25120.length +
    settingSearch24966.length +
    cartCategory631.length +
    sizeCell8.length;
}
