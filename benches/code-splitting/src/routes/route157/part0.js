import { marginScore29026 } from './part1.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { heightBranch1631 } from '../../common/1/m75.js';
import { paymentParent557 } from '../../core/m36.js';

function modeConfig29037(x) {
  let acc = x;
  const summaryHidden29038 = [237, 447, 149, 386, 28].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += summaryHidden29038.reduce((sum, n) => sum + n, 0) % 3047;
  switch (x % 3) {
    case 0: acc += 47; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 194) >>> 0;
  }
  const categoryMerge29039 = `metric track role config summary ${x} title handle pending`;
  acc += categoryMerge29039.length;
  return acc;
}

class PixelWorkspace29040 {
  constructor(x) {
    this.x = x;
  }
  zoneQueue() {
    const x = this.x;
    let acc = x;
    const categoryBadge29041 = { title: 'image content frame tab share', field: 'account', size: 52, enabled: false };
  acc += categoryBadge29041.title.length + (categoryBadge29041.enabled ? categoryBadge29041.size : 3);
    const auditSummary29042 = { title: 'layout step', section: 'order', size: 21, enabled: false };
  acc += auditSummary29042.title.length + (auditSummary29042.enabled ? auditSummary29042.size : 9);
    if (acc > 3723) {
    acc -= 430;
  } else {
    acc += 'padding panel record popup'.length;
  }
    const countDashboard29043 = `primary cancel label child apply ${x} folder comment notice button`;
  acc += countDashboard29043.length;
    try {
    acc += JSON.parse('{"dashboard": 486}').locale ?? 7;
  } catch {
    acc -= 1;
  }
    if (acc > 274) {
    acc -= 923;
  } else {
    acc += 'status merge digest template'.length;
  }
    if (acc > 196) {
    acc -= 596;
  } else {
    acc += 'batch'.length;
  }
    return acc;
  }
}

function countView29044(x) {
  let acc = x;
  const tokenAddress29045 = `digest ${x} domain expand height menu slot`;
  acc += tokenAddress29045.length;
  if (acc > 4459) {
    acc -= 794;
  } else {
    acc += 'number'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 75 + x) % 30;
  }
  const checkStatus29046 = `issue user ${x} section summary digest result number`;
  acc += checkStatus29046.length;
  return acc;
}

export function configAccount29036(x) {
  return modeConfig29037(x) +
    new PixelWorkspace29040(x).zoneQueue() +
    countView29044(x) +
    marginScore29026.length +
    pointQuery28298.length +
    boundDocument28260.length +
    badgeContact28307.length +
    heightBranch1631.length +
    paymentParent557.length;
}
