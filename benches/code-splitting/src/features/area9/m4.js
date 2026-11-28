import { domainBadge21248 } from './m0.js';
import { statusLabel21277 } from './m2.js';
import { themePayment195 } from '../../core/m13.js';
import { cartCategory631 } from '../../common/0/m0.js';

class CommentRate21311 {
  constructor(x) {
    this.x = x;
  }
  drawerCategory() {
    const x = this.x;
    let acc = x;
    const codeLayout21312 = [479, 104, 48, 497, 9].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += codeLayout21312.reduce((sum, n) => sum + n, 0) % 7502;
    switch (x % 5) {
    case 0: acc += 89; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 219) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 24) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 76 + x) % 23;
  }
    return acc;
  }
}

export function shiftStatus21310(x) {
  return new CommentRate21311(x).drawerCategory() +
    domainBadge21248.length +
    statusLabel21277.length +
    themePayment195.length +
    cartCategory631.length;
}
