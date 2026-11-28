import { iconPosition28372 } from './m8.js';
import { edgeWorkspace28481 } from './m14.js';
import { expandFeature24 } from '../../core/m2.js';

class ChildVendor28715 {
  constructor(x) {
    this.x = x;
  }
  contentComment() {
    const x = this.x;
    let acc = x;
    const cachePeriod28716 = [287, 297, 318, 91, 494, 265].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += cachePeriod28716.reduce((sum, n) => sum + n, 0) % 2545;
    if (acc > 834) {
    acc -= 606;
  } else {
    acc += 'index config primary'.length;
  }
    const deviceEntry28717 = `apply ${x} content value file display`;
  acc += deviceEntry28717.length;
    try {
    acc += JSON.parse('{"cluster": 624}').timer ?? 2;
  } catch {
    acc -= 1;
  }
    if (acc > 2485) {
    acc -= 730;
  } else {
    acc += 'domain limit'.length;
  }
    return acc;
  }
}

function entryCommit28718(x) {
  let acc = x;
  const auditPoint28719 = `border ${x} value mode amount delta`;
  acc += auditPoint28719.length;
  return acc;
}

export function invoiceClose28714(x) {
  return new ChildVendor28715(x).contentComment() +
    entryCommit28718(x) +
    iconPosition28372.length +
    edgeWorkspace28481.length +
    expandFeature24.length;
}
