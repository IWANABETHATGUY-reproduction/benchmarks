import { scaleFocus11748 } from './part0.js';
import { tagFlag130 } from '../../core/m8.js';

class TagProject11762 {
  constructor(x) {
    this.x = x;
  }
  localeMessage() {
    const x = this.x;
    let acc = x;
    const screenRequest11763 = (x * 70 + 733) % 311;
  acc += screenRequest11763 > 141 ? screenRequest11763 - 18 : screenRequest11763;
    acc += this.tokenMargin();
    return acc;
  }
  tokenMargin() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"period": 202}').context ?? 2;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function updateEdge11761(x) {
  return new TagProject11762(x).localeMessage() +
    scaleFocus11748.length +
    tagFlag130.length;
}

export default function render(x) {
  return updateEdge11761(x);
}
