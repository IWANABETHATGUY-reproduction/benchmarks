import { eachDayOfInterval as dfEachDayOfInterval, endOfMonth as dfEndOfMonth, subMonths as dfSubMonths } from 'date-fns';
import { paymentIcon7330 } from './m0.js';
import { badgeDebounce7513 } from './m12.js';
import { auditLimit0 } from '../../core/m0.js';

function screenPopup7624(x) {
  let acc = x;
  if (acc > 712) {
    acc -= 726;
  } else {
    acc += 'edge dashboard footer target'.length;
  }
  const summaryLayout7625 = { title: 'option shadow flag address merge sample', count: 'locale', size: 4, enabled: false };
  acc += summaryLayout7625.title.length + (summaryLayout7625.enabled ? summaryLayout7625.size : 1);
  switch (x % 5) {
    case 0: acc += 36; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 95) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 91; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 220) >>> 0;
  }
  const seriesMode7626 = { title: 'pending search margin balance', order: 'window', size: 59, enabled: true };
  acc += seriesMode7626.title.length + (seriesMode7626.enabled ? seriesMode7626.size : 3);
  return acc;
}

function policyBranch7627(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"column": 563}').score ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 15;
  }
  if (acc > 2105) {
    acc -= 229;
  } else {
    acc += 'check series'.length;
  }
  const colorMarker7628 = new Map([['amountCard', 94], ['recordShadow', 3], ['orderAction', 72], ['resultBlock', 47], ['rangeAsset', 92]]);
  acc += (colorMarker7628.get('amountCard') ?? 0) + colorMarker7628.size;
  return acc;
}

export function actionTag7623(x) {
  return screenPopup7624(x) +
    policyBranch7627(x) +
    dfEachDayOfInterval.length +
    dfEndOfMonth.length +
    dfSubMonths.length +
    paymentIcon7330.length +
    badgeDebounce7513.length +
    auditLimit0.length;
}
