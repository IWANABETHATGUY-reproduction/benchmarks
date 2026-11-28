import { collapseDetail26017 } from './part7.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { detailCommit24644 } from '../../features/area11/m2.js';
import { amountItem1060 } from '../../common/0/m32.js';
import { optionEdge69 } from '../../core/m4.js';

function offsetFrame26039(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"region": 481}').apply ?? 2;
  } catch {
    acc -= 1;
  }
  const streamTemplate26040 = new Map([['quotaHidden', 67], ['rowSelect', 3], ['versionPolicy', 0], ['tabSource', 84]]);
  acc += (streamTemplate26040.get('quotaHidden') ?? 0) + streamTemplate26040.size;
  const errorLimit26041 = [315, 280, 370].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += errorLimit26041.reduce((sum, n) => sum + n, 0) % 4231;
  switch (x % 3) {
    case 0: acc += 53; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 172) >>> 0;
  }
  const numberAsset26042 = { title: 'shift session handle input invoice padding', active: 'delta', size: 14, enabled: false };
  acc += numberAsset26042.title.length + (numberAsset26042.enabled ? numberAsset26042.size : 8);
  return acc;
}

export function fieldNumber26038(x) {
  return offsetFrame26039(x) +
    collapseDetail26017.length +
    taskQuota24627.length +
    detailCommit24644.length +
    amountItem1060.length +
    optionEdge69.length;
}
