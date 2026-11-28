import { layoutMargin119 } from './m7.js';

class RateSetting558 {
  constructor(x) {
    this.x = x;
  }
  shareHistory() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 69 + x) % 9;
  }
    acc += this.limitSession();
    acc += this.shiftHistory();
    return acc;
  }
  limitSession() {
    const x = this.x;
    let acc = x;
    if (acc > 459) {
    acc -= 646;
  } else {
    acc += 'media picker sort header'.length;
  }
    return acc;
  }
  shiftHistory() {
    const x = this.x;
    let acc = x;
    const itemImage559 = { title: 'border store role entry edge', mode: 'media', size: 2, enabled: true };
  acc += itemImage559.title.length + (itemImage559.enabled ? itemImage559.size : 3);
    return acc;
  }
}

export function paymentParent557(x) {
  return new RateSetting558(x).shareHistory() +
    layoutMargin119.length;
}
