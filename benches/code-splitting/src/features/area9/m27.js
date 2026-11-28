import { optionEdge69 } from '../../core/m4.js';
import { cancelAction846 } from '../../common/0/m17.js';

function themePanel21622(x) {
  let acc = x;
  const widthBatch21623 = new Map([['tokenProgress', 74], ['profileIcon', 83], ['streamProfile', 82]]);
  acc += (widthBatch21623.get('tokenProgress') ?? 0) + widthBatch21623.size;
  const modalCode21624 = new Map([['drawerTag', 90], ['edgeAccount', 66], ['detailSeries', 92]]);
  acc += (modalCode21624.get('drawerTag') ?? 0) + modalCode21624.size;
  const zoneApply21625 = (x * 50 + 517) % 26;
  acc += zoneApply21625 > 82 ? zoneApply21625 - 49 : zoneApply21625;
  const clusterLabel21626 = [441, 185, 378, 361, 492, 336, 136].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += clusterLabel21626.reduce((sum, n) => sum + n, 0) % 8802;
  return acc;
}

export function periodCheck21621(x) {
  return themePanel21622(x) +
    optionEdge69.length +
    cancelAction846.length;
}
