import { columnInput7298 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { expandFeature24 } from '../../core/m2.js';

function modalFile7304(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 40; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 145) >>> 0;
  }
  const cityButton7305 = { title: 'email shift role', invoice: 'report', size: 27, enabled: true };
  acc += cityButton7305.title.length + (cityButton7305.enabled ? cityButton7305.size : 4);
  return acc;
}

export function detailTemplate7303(x) {
  return modalFile7304(x) +
    columnInput7298.length +
    auditLimit0.length +
    expandFeature24.length;
}

export default function render(x) {
  return detailTemplate7303(x);
}
