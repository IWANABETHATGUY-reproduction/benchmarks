import { limitIssue8488 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

class EdgeButton8492 {
  constructor(x) {
    this.x = x;
  }
  valueBuffer() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 86; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 203) >>> 0;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 25 + x) % 30;
  }
    acc += this.lookupLoader();
    acc += this.anchorPosition();
    return acc;
  }
  lookupLoader() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"member": 86}').row ?? 5;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 59 + x) % 25;
  }
    return acc;
  }
  anchorPosition() {
    const x = this.x;
    let acc = x;
    const periodValue8493 = new Map([['supportAccount', 76], ['scheduleWidth', 90], ['domainBound', 21], ['sourceDevice', 47], ['scopePreview', 78]]);
  acc += (periodValue8493.get('supportAccount') ?? 0) + periodValue8493.size;
    try {
    acc += JSON.parse('{"summary": 754}').number ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function windowShadow8491(x) {
  return new EdgeButton8492(x).valueBuffer() +
    limitIssue8488.length +
    auditLimit0.length;
}

export default function render(x) {
  return windowShadow8491(x);
}
