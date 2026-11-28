import { auditLimit0 } from '../../core/m0.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function zoneFeature14388(x) {
  let acc = x;
  const priceDrawer14389 = new Map([['balanceStream', 92], ['issueAddress', 55]]);
  acc += (priceDrawer14389.get('balanceStream') ?? 0) + priceDrawer14389.size;
  const planChannel14390 = [251, 387, 496, 482, 286, 204, 38, 242].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += planChannel14390.reduce((sum, n) => sum + n, 0) % 2992;
  const countSession14391 = [308, 246, 320, 108, 278, 220, 61].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += countSession14391.reduce((sum, n) => sum + n, 0) % 3494;
  return acc;
}

export function settingClose14387(x) {
  return zoneFeature14388(x) +
    auditLimit0.length +
    screenAnchor645.length;
}
