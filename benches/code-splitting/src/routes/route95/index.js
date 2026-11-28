import { dateMember19125 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { auditLimit0 } from '../../core/m0.js';

class PaymentLimit19137 {
  constructor(x) {
    this.x = x;
  }
  pageSetting() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"sample": 569}').flag ?? 4;
  } catch {
    acc -= 1;
  }
    acc += this.noticePreview();
    acc += this.childRoute();
    return acc;
  }
  noticePreview() {
    const x = this.x;
    let acc = x;
    const mediaMetric19138 = `point ${x} detail`;
  acc += mediaMetric19138.length;
    return acc;
  }
  childRoute() {
    const x = this.x;
    let acc = x;
    if (acc > 1598) {
    acc -= 220;
  } else {
    acc += 'path'.length;
  }
    return acc;
  }
}

export function taskWindow19136(x) {
  return new PaymentLimit19137(x).pageSetting() +
    dateMember19125.length +
    sizeCell8.length +
    auditLimit0.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget2/index.js');
  return taskWindow19136(x) + widget.default(x);
}
