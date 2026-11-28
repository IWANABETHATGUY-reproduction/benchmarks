import { pageCluster24101 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { expandFeature24 } from '../../core/m2.js';

function debounceDebounce24168(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 40; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 49) >>> 0;
  }
  const spanConfirm24169 = (x * 71 + 697) % 28;
  acc += spanConfirm24169 > 104 ? spanConfirm24169 - 8 : spanConfirm24169;
  const styleFeature24170 = new Map([['layoutTarget', 69], ['checkLookup', 75], ['groupBilling', 23]]);
  acc += (styleFeature24170.get('layoutTarget') ?? 0) + styleFeature24170.size;
  return acc;
}

export function rangeShadow24167(x) {
  return debounceDebounce24168(x) +
    pageCluster24101.length +
    auditLimit0.length +
    expandFeature24.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return rangeShadow24167(x);
}
