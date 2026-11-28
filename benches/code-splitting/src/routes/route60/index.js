import { bannerIssue14617 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

class SampleMessage14629 {
  constructor(x) {
    this.x = x;
  }
  exportColumn() {
    const x = this.x;
    let acc = x;
    const itemMenu14630 = `timer ${x} expand project edge select total`;
  acc += itemMenu14630.length;
    try {
    acc += JSON.parse('{"update": 390}').cell ?? 8;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"stream": 226}').domain ?? 6;
  } catch {
    acc -= 1;
  }
    if (acc > 3329) {
    acc -= 683;
  } else {
    acc += 'profile mode policy anchor'.length;
  }
    acc += this.debounceModal();
    return acc;
  }
  debounceModal() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 21;
  }
    const collapseColor14631 = (x * 93 + 238) % 304;
  acc += collapseColor14631 > 57 ? collapseColor14631 - 34 : collapseColor14631;
    const summaryPoint14632 = [16, 425, 204, 181, 397, 290].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += summaryPoint14632.reduce((sum, n) => sum + n, 0) % 3048;
    const cartCell14633 = (x * 7 + 1) % 377;
  acc += cartCell14633 > 112 ? cartCell14633 - 1 : cartCell14633;
    return acc;
  }
}

export function optionList14628(x) {
  return new SampleMessage14629(x).exportColumn() +
    bannerIssue14617.length +
    auditLimit0.length;
}

export default function render(x) {
  return optionList14628(x);
}
