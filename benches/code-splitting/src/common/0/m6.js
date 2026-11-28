import { expandFeature24 } from '../../core/m2.js';
import { totalUpload640 } from './m1.js';

function childTotal673(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"score": 596}').path ?? 9;
  } catch {
    acc -= 1;
  }
  const marginUser674 = [259, 456, 317, 95, 199, 12, 360].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += marginUser674.reduce((sum, n) => sum + n, 0) % 7718;
  const filterZone675 = new Map([['pickerChild', 3], ['cancelShadow', 47], ['modeCache', 38], ['loaderGroup', 77]]);
  acc += (filterZone675.get('pickerChild') ?? 0) + filterZone675.size;
  switch (x % 4) {
    case 0: acc += 95; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 20) >>> 0;
  }
  const limitOrder676 = new Map([['bannerMetric', 3], ['pickerTrend', 99]]);
  acc += (limitOrder676.get('bannerMetric') ?? 0) + limitOrder676.size;
  const quotaMonth677 = { title: 'scale message', close: 'marker', size: 30, enabled: true };
  acc += quotaMonth677.title.length + (quotaMonth677.enabled ? quotaMonth677.size : 4);
  return acc;
}

export function tabCategory672(x) {
  return childTotal673(x) +
    expandFeature24.length +
    totalUpload640.length;
}
