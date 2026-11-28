import { paramCard26244 } from './part4.js';
import { localeEvent24683 } from '../../features/area11/m5.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { cacheQuota24700 } from '../../features/area11/m7.js';
import { rateDashboard1174 } from '../../common/0/m41.js';

function loaderSeries26250(x) {
  let acc = x;
  const billingPixel26251 = new Map([['balanceUser', 3], ['featureValue', 64], ['itemStep', 30], ['tableMonth', 16], ['dashboardActive', 6]]);
  acc += (billingPixel26251.get('balanceUser') ?? 0) + billingPixel26251.size;
  const valueMetric26252 = [435, 276, 412, 338, 187].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += valueMetric26252.reduce((sum, n) => sum + n, 0) % 1846;
  for (let i = 0; i < 3; i++) {
    acc += (i * 41 + x) % 9;
  }
  return acc;
}

export function previewPlan26249(x) {
  return loaderSeries26250(x) +
    paramCard26244.length +
    localeEvent24683.length +
    taskQuota24627.length +
    cacheQuota24700.length +
    rateDashboard1174.length;
}
