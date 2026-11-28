import { rateTrack10698 } from './m6.js';
import { sizeCell8 } from '../../core/m1.js';

function seriesCommit11177(x) {
  let acc = x;
  const childStatus11178 = (x * 19 + 9) % 140;
  acc += childStatus11178 > 11 ? childStatus11178 - 36 : childStatus11178;
  switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 107) >>> 0;
  }
  try {
    acc += JSON.parse('{"block": 309}').calendar ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 2093) {
    acc -= 545;
  } else {
    acc += 'owner template page trend'.length;
  }
  if (acc > 2893) {
    acc -= 81;
  } else {
    acc += 'link profile group'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 25 + x) % 14;
  }
  return acc;
}

function lookupCheck11179(x) {
  let acc = x;
  const ownerMessage11180 = { title: 'active height rate window handle', value: 'digest', size: 25, enabled: true };
  acc += ownerMessage11180.title.length + (ownerMessage11180.enabled ? ownerMessage11180.size : 3);
  const linkBlock11181 = new Map([['searchOption', 94], ['scoreLink', 39], ['blockDisplay', 98], ['orderCustomer', 34], ['sampleChannel', 44]]);
  acc += (linkBlock11181.get('searchOption') ?? 0) + linkBlock11181.size;
  return acc;
}

export function modeBalance11176(x) {
  return seriesCommit11177(x) +
    lookupCheck11179(x) +
    rateTrack10698.length +
    sizeCell8.length;
}
