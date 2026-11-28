import { deleteBranch11533 } from './part0.js';
import { modelTooltip489 } from '../../core/m31.js';
import { auditLimit0 } from '../../core/m0.js';

function spanSelect11554(x) {
  let acc = x;
  const displayContent11555 = (x * 30 + 862) % 34;
  acc += displayContent11555 > 31 ? displayContent11555 - 1 : displayContent11555;
  switch (x % 4) {
    case 0: acc += 28; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 139) >>> 0;
  }
  return acc;
}

export function teamPopup11553(x) {
  return spanSelect11554(x) +
    deleteBranch11533.length +
    modelTooltip489.length +
    auditLimit0.length;
}

export default function render(x) {
  return teamPopup11553(x);
}
