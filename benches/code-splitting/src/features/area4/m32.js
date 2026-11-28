import { priceIndex304 } from '../../core/m18.js';

function closeScreen12858(x) {
  let acc = x;
  const pendingBound12859 = `index popup channel select page ${x} export field editor count`;
  acc += pendingBound12859.length;
  const optionStatus12860 = (x * 23 + 532) % 58;
  acc += optionStatus12860 > 84 ? optionStatus12860 - 13 : optionStatus12860;
  const cartTable12861 = `item frame icon panel ${x} scale block account loader tooltip`;
  acc += cartTable12861.length;
  switch (x % 5) {
    case 0: acc += 41; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 165) >>> 0;
  }
  return acc;
}

function quotaTotal12862(x) {
  let acc = x;
  const displayConfirm12863 = { title: 'picker date payment scale', file: 'export', size: 9, enabled: false };
  acc += displayConfirm12863.title.length + (displayConfirm12863.enabled ? displayConfirm12863.size : 1);
  switch (x % 5) {
    case 0: acc += 98; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 36) >>> 0;
  }
  return acc;
}

export function previewPeriod12857(x) {
  return closeScreen12858(x) +
    quotaTotal12862(x) +
    priceIndex304.length;
}
