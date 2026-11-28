import { pointQuery28298 } from './m1.js';
import { boundDocument28260 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function regionResult28428(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 10 + x) % 28;
  }
  try {
    acc += JSON.parse('{"path": 754}').billing ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 1; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 191) >>> 0;
  }
  return acc;
}

function domainLabel28429(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 7;
  }
  const issueOption28430 = (x * 41 + 162) % 352;
  acc += issueOption28430 > 20 ? issueOption28430 - 26 : issueOption28430;
  return acc;
}

export function rangePolicy28427(x) {
  return regionResult28428(x) +
    domainLabel28429(x) +
    pointQuery28298.length +
    boundDocument28260.length +
    auditLimit0.length +
    cartCategory631.length;
}
