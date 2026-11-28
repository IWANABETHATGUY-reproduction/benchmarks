import { pathField17797 } from '../../features/area7/m18.js';

function numberQuota18278(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 34 + x) % 30;
  }
  const labelRoute18279 = `result result team apply file ${x} history commit`;
  acc += labelRoute18279.length;
  const shareDetail18280 = { title: 'dashboard theme sheet', policy: 'role', size: 32, enabled: false };
  acc += shareDetail18280.title.length + (shareDetail18280.enabled ? shareDetail18280.size : 7);
  const billingPreview18281 = { title: 'sheet feature calendar', shift: 'file', size: 12, enabled: true };
  acc += billingPreview18281.title.length + (billingPreview18281.enabled ? billingPreview18281.size : 5);
  switch (x % 5) {
    case 0: acc += 12; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 106) >>> 0;
  }
  return acc;
}

function pointSize18282(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 22 + x) % 20;
  }
  return acc;
}

export function teamIcon18277(x) {
  return numberQuota18278(x) +
    pointSize18282(x) +
    pathField17797.length;
}
