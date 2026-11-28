import { toggleStep14000 } from './m0.js';
import { rateCluster14014 } from './m2.js';
import { sizeCell8 } from '../../core/m1.js';

function tooltipRate14228(x) {
  let acc = x;
  const planList14229 = { title: 'padding member schedule input', series: 'queue', size: 24, enabled: true };
  acc += planList14229.title.length + (planList14229.enabled ? planList14229.size : 1);
  const errorTotal14230 = `request role option cursor ${x} tag draft slot profile`;
  acc += errorTotal14230.length;
  try {
    acc += JSON.parse('{"action": 869}').ticket ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 4271) {
    acc -= 112;
  } else {
    acc += 'lookup display range'.length;
  }
  try {
    acc += JSON.parse('{"rule": 68}').vendor ?? 6;
  } catch {
    acc -= 1;
  }
  const drawerCount14231 = new Map([['querySession', 85], ['roleCursor', 60], ['settingQueue', 16]]);
  acc += (drawerCount14231.get('querySession') ?? 0) + drawerCount14231.size;
  const sheetPath14232 = (x * 40 + 321) % 131;
  acc += sheetPath14232 > 107 ? sheetPath14232 - 35 : sheetPath14232;
  const pendingFilter14233 = [53, 421, 42, 282, 215, 442, 235, 475].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += pendingFilter14233.reduce((sum, n) => sum + n, 0) % 520;
  return acc;
}

function vendorActive14234(x) {
  let acc = x;
  const bufferCache14235 = [261, 85, 410, 484, 304].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += bufferCache14235.reduce((sum, n) => sum + n, 0) % 5030;
  return acc;
}

export function dateReview14227(x) {
  return tooltipRate14228(x) +
    vendorActive14234(x) +
    toggleStep14000.length +
    rateCluster14014.length +
    sizeCell8.length;
}
