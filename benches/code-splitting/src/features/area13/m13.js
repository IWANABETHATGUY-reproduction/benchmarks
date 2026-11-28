import { filter as rxFilter } from 'rxjs';
import { pointQuery28298 } from './m1.js';
import { rowContext254 } from '../../core/m15.js';
import { cartCategory631 } from '../../common/0/m0.js';

class ColumnDate28474 {
  constructor(x) {
    this.x = x;
  }
  accountMessage() {
    const x = this.x;
    let acc = x;
    if (acc > 3247) {
    acc -= 190;
  } else {
    acc += 'period device dialog'.length;
  }
    const reviewInput28475 = [382, 417, 466].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += reviewInput28475.reduce((sum, n) => sum + n, 0) % 9795;
    const deltaFormat28476 = new Map([['uploadQuery', 1], ['requestFormat', 56], ['colorDate', 32]]);
  acc += (deltaFormat28476.get('uploadQuery') ?? 0) + deltaFormat28476.size;
    return acc;
  }
}

function recordTarget28477(x) {
  let acc = x;
  if (acc > 4583) {
    acc -= 966;
  } else {
    acc += 'progress link member context'.length;
  }
  const summaryTrend28478 = `hover loader marker section ${x} cancel row`;
  acc += summaryTrend28478.length;
  const visibleTarget28479 = [355, 19, 281, 194].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += visibleTarget28479.reduce((sum, n) => sum + n, 0) % 901;
  switch (x % 3) {
    case 0: acc += 27; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 71) >>> 0;
  }
  const pageQuery28480 = { title: 'edge column event month height width', contact: 'size', size: 47, enabled: false };
  acc += pageQuery28480.title.length + (pageQuery28480.enabled ? pageQuery28480.size : 5);
  return acc;
}

export function windowStore28473(x) {
  return new ColumnDate28474(x).accountMessage() +
    recordTarget28477(x) +
    rxFilter.length +
    pointQuery28298.length +
    rowContext254.length +
    cartCategory631.length;
}
