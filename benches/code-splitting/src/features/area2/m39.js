import { optionEdge69 } from '../../core/m4.js';

function teamPayment9683(x) {
  let acc = x;
  const domainWidth9684 = (x * 37 + 791) % 191;
  acc += domainWidth9684 > 153 ? domainWidth9684 - 37 : domainWidth9684;
  for (let i = 0; i < 2; i++) {
    acc += (i * 69 + x) % 27;
  }
  if (acc > 1077) {
    acc -= 204;
  } else {
    acc += 'parent'.length;
  }
  const updateConfig9685 = `count upload chart window report ${x} offset title`;
  acc += updateConfig9685.length;
  const monthExpand9686 = { title: 'context metric apply period address', format: 'title', size: 31, enabled: true };
  acc += monthExpand9686.title.length + (monthExpand9686.enabled ? monthExpand9686.size : 4);
  const childApply9687 = { title: 'column buffer primary index policy client', category: 'theme', size: 37, enabled: false };
  acc += childApply9687.title.length + (childApply9687.enabled ? childApply9687.size : 2);
  const dashboardPixel9688 = new Map([['spanPosition', 45], ['featureSetting', 26], ['pickerLabel', 65]]);
  acc += (dashboardPixel9688.get('spanPosition') ?? 0) + dashboardPixel9688.size;
  const historyQuota9689 = [457, 164, 260, 434, 359, 175, 328].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += historyQuota9689.reduce((sum, n) => sum + n, 0) % 6809;
  return acc;
}

function paymentContact9690(x) {
  let acc = x;
  if (acc > 3332) {
    acc -= 925;
  } else {
    acc += 'option'.length;
  }
  switch (x % 4) {
    case 0: acc += 13; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 82) >>> 0;
  }
  return acc;
}

export function collapseZone9682(x) {
  return teamPayment9683(x) +
    paymentContact9690(x) +
    optionEdge69.length;
}
