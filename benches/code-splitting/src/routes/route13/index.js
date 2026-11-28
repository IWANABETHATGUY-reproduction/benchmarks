import { childFrame8109 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { layoutMargin119 } from '../../core/m7.js';

class HistoryError8135 {
  constructor(x) {
    this.x = x;
  }
  inputActive() {
    const x = this.x;
    let acc = x;
    const scaleShare8136 = [89, 409, 474, 109, 301].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += scaleShare8136.reduce((sum, n) => sum + n, 0) % 4329;
    acc += this.viewMessage();
    return acc;
  }
  viewMessage() {
    const x = this.x;
    let acc = x;
    const entryDate8137 = [395, 303, 252, 374, 242, 67, 343].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += entryDate8137.reduce((sum, n) => sum + n, 0) % 2280;
    return acc;
  }
}

export function seriesUser8134(x) {
  return new HistoryError8135(x).inputActive() +
    childFrame8109.length +
    auditLimit0.length +
    layoutMargin119.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return seriesUser8134(x);
}
