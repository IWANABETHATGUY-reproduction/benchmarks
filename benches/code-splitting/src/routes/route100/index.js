import { tagOption20336 } from './part0.js';
import { priceIndex304 } from '../../core/m18.js';

class HistoryCommit20368 {
  constructor(x) {
    this.x = x;
  }
  monthSchedule() {
    const x = this.x;
    let acc = x;
    if (acc > 1215) {
    acc -= 128;
  } else {
    acc += 'position rate'.length;
  }
    switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 169) >>> 0;
  }
    return acc;
  }
}

export function categoryError20367(x) {
  return new HistoryCommit20368(x).monthSchedule() +
    tagOption20336.length +
    priceIndex304.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return categoryError20367(x);
}
