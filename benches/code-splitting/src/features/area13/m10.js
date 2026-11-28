import { filter as rxFilter, map as rxMap } from 'rxjs';
import { auditLimit0 } from '../../core/m0.js';

class PendingRate28432 {
  constructor(x) {
    this.x = x;
  }
  countDisplay() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 70 + x) % 22;
  }
    acc += this.progressFeature();
    acc += this.userProgress();
    return acc;
  }
  progressFeature() {
    const x = this.x;
    let acc = x;
    if (acc > 3758) {
    acc -= 527;
  } else {
    acc += 'timer month export'.length;
  }
    return acc;
  }
  userProgress() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 3 + x) % 20;
  }
    return acc;
  }
}

export function modalAddress28431(x) {
  return new PendingRate28432(x).countDisplay() +
    rxFilter.length +
    rxMap.length +
    auditLimit0.length;
}
