import { configAccount29036 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { sizeCell8 } from '../../core/m1.js';

class PreviewSelect29048 {
  constructor(x) {
    this.x = x;
  }
  cardCaption() {
    const x = this.x;
    let acc = x;
    const pixelTicket29049 = (x * 85 + 552) % 329;
  acc += pixelTicket29049 > 53 ? pixelTicket29049 - 8 : pixelTicket29049;
    const dialogDocument29050 = (x * 49 + 991) % 123;
  acc += dialogDocument29050 > 24 ? dialogDocument29050 - 50 : dialogDocument29050;
    for (let i = 0; i < 2; i++) {
    acc += (i * 57 + x) % 28;
  }
    const captionFolder29051 = (x * 61 + 999) % 259;
  acc += captionFolder29051 > 145 ? captionFolder29051 - 48 : captionFolder29051;
    return acc;
  }
}

export function stepSheet29047(x) {
  return new PreviewSelect29048(x).cardCaption() +
    configAccount29036.length +
    auditLimit0.length +
    sizeCell8.length;
}

export default function render(x) {
  return stepSheet29047(x);
}
