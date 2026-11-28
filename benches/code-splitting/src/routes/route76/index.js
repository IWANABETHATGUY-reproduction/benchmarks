import { borderToken16834 } from './part0.js';
import { focusTrack388 } from '../../core/m22.js';
import { themePayment195 } from '../../core/m13.js';

class RateSchedule16846 {
  constructor(x) {
    this.x = x;
  }
  uploadColumn() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 50 + x) % 19;
  }
    acc += this.parentSpan();
    return acc;
  }
  parentSpan() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 37 + x) % 17;
  }
    return acc;
  }
}

export function rateOffset16845(x) {
  return new RateSchedule16846(x).uploadColumn() +
    borderToken16834.length +
    focusTrack388.length +
    themePayment195.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return rateOffset16845(x);
}
