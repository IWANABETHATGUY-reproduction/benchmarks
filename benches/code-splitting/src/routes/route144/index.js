import { anchorVersion27168 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function activeReview27186(x) {
  let acc = x;
  const cityTicket27187 = (x * 73 + 364) % 226;
  acc += cityTicket27187 > 105 ? cityTicket27187 - 19 : cityTicket27187;
  switch (x % 4) {
    case 0: acc += 13; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 173) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 33; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 159) >>> 0;
  }
  if (acc > 4707) {
    acc -= 159;
  } else {
    acc += 'payment share template sort'.length;
  }
  return acc;
}

export function reportFormat27185(x) {
  return activeReview27186(x) +
    anchorVersion27168.length +
    auditLimit0.length;
}

export default function render(x) {
  return reportFormat27185(x);
}
