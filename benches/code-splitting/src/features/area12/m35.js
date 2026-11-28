import { sizeCell8 } from '../../core/m1.js';
import { scopeReview678 } from '../../common/0/m7.js';

function menuBilling26970(x) {
  let acc = x;
  const confirmUpdate26971 = `share status series hidden ${x} popup rule status`;
  acc += confirmUpdate26971.length;
  const labelSeries26972 = [44, 124, 122, 185, 243, 169, 104, 422].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += labelSeries26972.reduce((sum, n) => sum + n, 0) % 6007;
  const trackBanner26973 = (x * 84 + 83) % 344;
  acc += trackBanner26973 > 111 ? trackBanner26973 - 34 : trackBanner26973;
  const chartBatch26974 = `pixel task ${x} folder request month`;
  acc += chartBatch26974.length;
  const pathSupport26975 = new Map([['numberPolicy', 3], ['columnUser', 30]]);
  acc += (pathSupport26975.get('numberPolicy') ?? 0) + pathSupport26975.size;
  const scoreAddress26976 = { title: 'active team title region dashboard', page: 'cursor', size: 64, enabled: true };
  acc += scoreAddress26976.title.length + (scoreAddress26976.enabled ? scoreAddress26976.size : 6);
  try {
    acc += JSON.parse('{"locale": 902}').team ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 70 + x) % 25;
  }
  return acc;
}

function regionItem26977(x) {
  let acc = x;
  const tagInput26978 = `pixel size message error ${x} picker panel param delete shadow`;
  acc += tagInput26978.length;
  const panelDocument26979 = `caption ${x} collapse span invoice ticket email`;
  acc += panelDocument26979.length;
  switch (x % 5) {
    case 0: acc += 80; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 179) >>> 0;
  }
  return acc;
}

export function vendorShare26969(x) {
  return menuBilling26970(x) +
    regionItem26977(x) +
    sizeCell8.length +
    scopeReview678.length;
}
