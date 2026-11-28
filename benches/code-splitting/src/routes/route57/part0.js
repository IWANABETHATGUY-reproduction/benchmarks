import { sortMetric13787 } from './part1.js';
import { handleRoute12550 } from '../../features/area4/m11.js';
import { rowExport12757 } from '../../features/area4/m25.js';
import { settingFrame12582 } from '../../features/area4/m12.js';

function rateReport13792(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"child": 520}').role ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 374) {
    acc -= 271;
  } else {
    acc += 'detail collapse buffer'.length;
  }
  const contactCity13793 = [466, 129, 254, 390, 289, 316, 228, 371].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += contactCity13793.reduce((sum, n) => sum + n, 0) % 6095;
  const sizeInput13794 = [125, 8, 476].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += sizeInput13794.reduce((sum, n) => sum + n, 0) % 2836;
  for (let i = 0; i < 3; i++) {
    acc += (i * 20 + x) % 20;
  }
  return acc;
}

function vendorStore13795(x) {
  let acc = x;
  const badgeIssue13796 = `data popup role version ${x} address`;
  acc += badgeIssue13796.length;
  return acc;
}

export function ruleUpdate13791(x) {
  return rateReport13792(x) +
    vendorStore13795(x) +
    sortMetric13787.length +
    handleRoute12550.length +
    rowExport12757.length +
    settingFrame12582.length;
}
