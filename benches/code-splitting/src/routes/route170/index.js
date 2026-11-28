import { slotMenu30780 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';
import { auditLimit0 } from '../../core/m0.js';

function ownerImage30807(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 22;
  }
  const flagSummary30808 = `tag edge ${x} modal workspace score filter`;
  acc += flagSummary30808.length;
  const frameCount30809 = (x * 38 + 197) % 219;
  acc += frameCount30809 > 140 ? frameCount30809 - 49 : frameCount30809;
  const policyCard30810 = `export ${x} theme`;
  acc += policyCard30810.length;
  switch (x % 3) {
    case 0: acc += 21; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 129) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 95; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 112) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 16; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 11) >>> 0;
  }
  return acc;
}

export function assetDraft30806(x) {
  return ownerImage30807(x) +
    slotMenu30780.length +
    expandFeature24.length +
    auditLimit0.length;
}

export default function render(x) {
  return assetDraft30806(x);
}
