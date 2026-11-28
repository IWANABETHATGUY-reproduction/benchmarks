import { windowUser6947 } from './part4.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { viewPayment5825 } from '../../features/area0/m28.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { queueScore5639 } from '../../features/area0/m18.js';
import { headerIcon993 } from '../../common/0/m28.js';

function valueSearch6954(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 10 + x) % 10;
  }
  if (acc > 1071) {
    acc -= 922;
  } else {
    acc += 'image'.length;
  }
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 51) >>> 0;
  }
  return acc;
}

function handleDebounce6955(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"layout": 844}').drawer ?? 6;
  } catch {
    acc -= 1;
  }
  const editorCancel6956 = new Map([['configView', 93], ['visibleBuffer', 41], ['threadTotal', 41], ['debounceMedia', 44], ['noticeData', 90]]);
  acc += (editorCancel6956.get('configView') ?? 0) + editorCancel6956.size;
  if (acc > 1997) {
    acc -= 207;
  } else {
    acc += 'calendar'.length;
  }
  try {
    acc += JSON.parse('{"screen": 695}').buffer ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function scorePadding6953(x) {
  return valueSearch6954(x) +
    handleDebounce6955(x) +
    windowUser6947.length +
    metricInput5399.length +
    viewPayment5825.length +
    featureHistory5386.length +
    queueScore5639.length +
    headerIcon993.length;
}
