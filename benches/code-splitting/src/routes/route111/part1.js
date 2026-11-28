import { taskField22175 } from './part2.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { commitAction21452 } from '../../features/area9/m14.js';
import { paramStep21355 } from '../../features/area9/m8.js';

function sectionCheck22198(x) {
  let acc = x;
  const statusLayout22199 = new Map([['dialogComment', 30], ['policyClose', 58], ['historyPixel', 0]]);
  acc += (statusLayout22199.get('dialogComment') ?? 0) + statusLayout22199.size;
  const confirmDrawer22200 = (x * 51 + 962) % 410;
  acc += confirmDrawer22200 > 190 ? confirmDrawer22200 - 32 : confirmDrawer22200;
  const pointToken22201 = [338, 145, 277, 201, 122, 379, 71, 305].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += pointToken22201.reduce((sum, n) => sum + n, 0) % 9665;
  const scheduleButton22202 = { title: 'apply policy', template: 'comment', size: 21, enabled: true };
  acc += scheduleButton22202.title.length + (scheduleButton22202.enabled ? scheduleButton22202.size : 4);
  return acc;
}

export function paymentTag22197(x) {
  return sectionCheck22198(x) +
    taskField22175.length +
    domainBadge21248.length +
    commitAction21452.length +
    paramStep21355.length;
}
