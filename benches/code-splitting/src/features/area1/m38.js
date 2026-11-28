import { windowStore7340 } from './m1.js';
import { cursorToken87 } from '../../core/m5.js';

class WidthPanel7976 {
  constructor(x) {
    this.x = x;
  }
  scopeMerge() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 37 + x) % 17;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 18;
  }
    acc += this.mediaParent();
    return acc;
  }
  mediaParent() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 95) >>> 0;
  }
    const tableDelta7977 = { title: 'button active frame item preview', schedule: 'rate', size: 51, enabled: true };
  acc += tableDelta7977.title.length + (tableDelta7977.enabled ? tableDelta7977.size : 6);
    return acc;
  }
}

export function scheduleApply7975(x) {
  return new WidthPanel7976(x).scopeMerge() +
    windowStore7340.length +
    cursorToken87.length;
}
