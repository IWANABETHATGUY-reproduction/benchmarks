import { sessionVersion10581 } from './m1.js';
import { draftPanel10945 } from './m22.js';
import { auditLimit0 } from '../../core/m0.js';

function entryStep11097(x) {
  let acc = x;
  const issueResult11098 = [332, 177, 13, 316].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += issueResult11098.reduce((sum, n) => sum + n, 0) % 463;
  try {
    acc += JSON.parse('{"trend": 402}').workspace ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 63 + x) % 29;
  }
  if (acc > 3935) {
    acc -= 946;
  } else {
    acc += 'slot'.length;
  }
  switch (x % 3) {
    case 0: acc += 61; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 114) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 30;
  }
  const toggleAmount11099 = new Map([['selectVendor', 16], ['pathPoint', 10]]);
  acc += (toggleAmount11099.get('selectVendor') ?? 0) + toggleAmount11099.size;
  return acc;
}

export function searchMessage11096(x) {
  return entryStep11097(x) +
    sessionVersion10581.length +
    draftPanel10945.length +
    auditLimit0.length;
}
