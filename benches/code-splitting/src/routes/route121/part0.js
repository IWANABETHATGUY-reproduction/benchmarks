import { selectColumn23662 } from './part1.js';
import { uploadPayment22836 } from '../../features/area10/m1.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { checkTooltip23208 } from '../../features/area10/m24.js';
import { cartCategory631 } from '../../common/0/m0.js';

class ContentCaption23671 {
  constructor(x) {
    this.x = x;
  }
  expandMarker() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 9 + x) % 16;
  }
    acc += this.frameBorder();
    acc += this.policyDrawer();
    return acc;
  }
  frameBorder() {
    const x = this.x;
    let acc = x;
    if (acc > 4445) {
    acc -= 365;
  } else {
    acc += 'billing cell account primary'.length;
  }
    return acc;
  }
  policyDrawer() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 39) >>> 0;
  }
    return acc;
  }
}

class HoverHandle23672 {
  constructor(x) {
    this.x = x;
  }
  sessionNotice() {
    const x = this.x;
    let acc = x;
    const hoverMessage23673 = [138, 112, 174, 18, 383, 414].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += hoverMessage23673.reduce((sum, n) => sum + n, 0) % 9162;
    try {
    acc += JSON.parse('{"item": 789}').update ?? 9;
  } catch {
    acc -= 1;
  }
    const supportAccount23674 = `page count ${x} history track`;
  acc += supportAccount23674.length;
    const rowRole23675 = new Map([['valueChart', 36], ['planSeries', 11]]);
  acc += (rowRole23675.get('valueChart') ?? 0) + rowRole23675.size;
    return acc;
  }
}

export function dataCancel23670(x) {
  return new ContentCaption23671(x).expandMarker() +
    new HoverHandle23672(x).sessionNotice() +
    selectColumn23662.length +
    uploadPayment22836.length +
    auditAccount22811.length +
    checkTooltip23208.length +
    cartCategory631.length;
}
