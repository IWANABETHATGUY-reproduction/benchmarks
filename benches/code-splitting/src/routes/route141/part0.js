import { issuePosition26198 } from './part1.js';
import { settingSearch24966 } from '../../features/area11/m21.js';
import { cacheQuota24700 } from '../../features/area11/m7.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { hiddenError24995 } from '../../features/area11/m23.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { auditLimit0 } from '../../core/m0.js';

class MarginScreen26221 {
  constructor(x) {
    this.x = x;
  }
  billingClient() {
    const x = this.x;
    let acc = x;
    const listProfile26222 = (x * 44 + 711) % 491;
  acc += listProfile26222 > 162 ? listProfile26222 - 11 : listProfile26222;
    const optionMargin26223 = `session debounce request session ${x} digest format`;
  acc += optionMargin26223.length;
    const collapseOrder26224 = [81, 123, 115, 88, 319, 271, 255].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += collapseOrder26224.reduce((sum, n) => sum + n, 0) % 5380;
    acc += this.sourcePrice();
    return acc;
  }
  sourcePrice() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 56) >>> 0;
  }
    const themeWidth26225 = new Map([['scopeQueue', 39], ['menuVendor', 27], ['memberAddress', 97]]);
  acc += (themeWidth26225.get('scopeQueue') ?? 0) + themeWidth26225.size;
    const dialogCell26226 = { title: 'zone report setting export', template: 'tag', size: 34, enabled: false };
  acc += dialogCell26226.title.length + (dialogCell26226.enabled ? dialogCell26226.size : 6);
    return acc;
  }
}

export function screenCheck26220(x) {
  return new MarginScreen26221(x).billingClient() +
    issuePosition26198.length +
    settingSearch24966.length +
    cacheQuota24700.length +
    taskQuota24627.length +
    hiddenError24995.length +
    cartCategory631.length +
    auditLimit0.length;
}
