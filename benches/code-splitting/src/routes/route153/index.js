import { channelOption28117 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { auditLimit0 } from '../../core/m0.js';

class LimitRegion28124 {
  constructor(x) {
    this.x = x;
  }
  timerCursor() {
    const x = this.x;
    let acc = x;
    const layoutMedia28125 = (x * 73 + 227) % 322;
  acc += layoutMedia28125 > 44 ? layoutMedia28125 - 11 : layoutMedia28125;
    const selectCaption28126 = new Map([['focusCustomer', 69], ['previewCustomer', 64]]);
  acc += (selectCaption28126.get('focusCustomer') ?? 0) + selectCaption28126.size;
    switch (x % 4) {
    case 0: acc += 34; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 4) >>> 0;
  }
    return acc;
  }
}

function batchToggle28127(x) {
  let acc = x;
  if (acc > 2554) {
    acc -= 577;
  } else {
    acc += 'model'.length;
  }
  const expandToggle28128 = [400, 245, 381, 18, 155].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += expandToggle28128.reduce((sum, n) => sum + n, 0) % 8062;
  return acc;
}

export function trendToken28123(x) {
  return new LimitRegion28124(x).timerCursor() +
    batchToggle28127(x) +
    channelOption28117.length +
    sizeCell8.length +
    auditLimit0.length;
}

export default function render(x) {
  return trendToken28123(x);
}
