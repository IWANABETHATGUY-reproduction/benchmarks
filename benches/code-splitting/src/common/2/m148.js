import { sizeCell8 } from '../../core/m1.js';
import { auditLimit0 } from '../../core/m0.js';

function headerBalance2735(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 58; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 255) >>> 0;
  }
  try {
    acc += JSON.parse('{"hidden": 72}').column ?? 1;
  } catch {
    acc -= 1;
  }
  const roleShare2736 = `feature ${x} cancel`;
  acc += roleShare2736.length;
  switch (x % 4) {
    case 0: acc += 24; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 20) >>> 0;
  }
  return acc;
}

export function orderAsset2734(x) {
  return headerBalance2735(x) +
    sizeCell8.length +
    auditLimit0.length;
}
