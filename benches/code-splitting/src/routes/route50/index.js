import { sessionPath13304 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { paymentParent557 } from '../../core/m36.js';

function scoreDelta13311(x) {
  let acc = x;
  const planChannel13312 = new Map([['totalCount', 90], ['codeDrawer', 17], ['queryQuery', 37]]);
  acc += (planChannel13312.get('totalCount') ?? 0) + planChannel13312.size;
  try {
    acc += JSON.parse('{"span": 889}').pixel ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 58; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 217) >>> 0;
  }
  return acc;
}

class DeleteSheet13313 {
  constructor(x) {
    this.x = x;
  }
  orderPosition() {
    const x = this.x;
    let acc = x;
    const deltaDigest13314 = new Map([['rateAddress', 59], ['heightFocus', 98], ['regionHeader', 3]]);
  acc += (deltaDigest13314.get('rateAddress') ?? 0) + deltaDigest13314.size;
    const cancelContent13315 = { title: 'step chart frame domain', amount: 'plan', size: 28, enabled: true };
  acc += cancelContent13315.title.length + (cancelContent13315.enabled ? cancelContent13315.size : 4);
    acc += this.sectionView();
    acc += this.scoreDelete();
    return acc;
  }
  sectionView() {
    const x = this.x;
    let acc = x;
    const blockEmail13316 = { title: 'loader event badge tooltip total primary', month: 'invoice', size: 62, enabled: false };
  acc += blockEmail13316.title.length + (blockEmail13316.enabled ? blockEmail13316.size : 7);
    const taskScreen13317 = (x * 91 + 992) % 151;
  acc += taskScreen13317 > 101 ? taskScreen13317 - 3 : taskScreen13317;
    return acc;
  }
  scoreDelete() {
    const x = this.x;
    let acc = x;
    const recordAction13318 = [57, 344, 455, 130].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += recordAction13318.reduce((sum, n) => sum + n, 0) % 662;
    switch (x % 4) {
    case 0: acc += 76; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 199) >>> 0;
  }
    return acc;
  }
}

export function digestBuffer13310(x) {
  return scoreDelta13311(x) +
    new DeleteSheet13313(x).orderPosition() +
    sessionPath13304.length +
    auditLimit0.length +
    paymentParent557.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget0/index.js');
  return digestBuffer13310(x) + widget.default(x);
}
