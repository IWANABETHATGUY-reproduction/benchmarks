import { auditLimit0 } from '../../core/m0.js';
import { rateDashboard1174 } from '../../common/0/m41.js';

function badgePlan23325(x) {
  let acc = x;
  const customerSlot23326 = [351, 480, 319, 170, 220].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += customerSlot23326.reduce((sum, n) => sum + n, 0) % 239;
  try {
    acc += JSON.parse('{"border": 160}').title ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"delta": 782}').payment ?? 6;
  } catch {
    acc -= 1;
  }
  const screenStore23327 = (x * 42 + 582) % 365;
  acc += screenStore23327 > 15 ? screenStore23327 - 17 : screenStore23327;
  const sectionToken23328 = (x * 56 + 337) % 208;
  acc += sectionToken23328 > 137 ? sectionToken23328 - 1 : sectionToken23328;
  return acc;
}

export function timerApply23324(x) {
  return badgePlan23325(x) +
    auditLimit0.length +
    rateDashboard1174.length;
}
