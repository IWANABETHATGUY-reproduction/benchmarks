import { resultReview25353 } from './part4.js';
import { edgeTemplate25147 } from '../../features/area11/m33.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { tableTrack24831 } from '../../features/area11/m12.js';
import { totalUpload640 } from '../../common/0/m1.js';

function linkTemplate25365(x) {
  let acc = x;
  const tooltipDetail25366 = (x * 46 + 920) % 141;
  acc += tooltipDetail25366 > 9 ? tooltipDetail25366 - 2 : tooltipDetail25366;
  try {
    acc += JSON.parse('{"section": 28}').issue ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"asset": 652}').amount ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"pixel": 564}').event ?? 5;
  } catch {
    acc -= 1;
  }
  const customerList25367 = new Map([['buttonTable', 0], ['markerAudit', 78], ['flagBatch', 62]]);
  acc += (customerList25367.get('buttonTable') ?? 0) + customerList25367.size;
  const flagPosition25368 = (x * 76 + 165) % 276;
  acc += flagPosition25368 > 20 ? flagPosition25368 - 5 : flagPosition25368;
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 24;
  }
  return acc;
}

function deleteCount25369(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 77; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 253) >>> 0;
  }
  const fieldNotice25370 = (x * 95 + 916) % 53;
  acc += fieldNotice25370 > 136 ? fieldNotice25370 - 43 : fieldNotice25370;
  const formatPosition25371 = new Map([['deltaBranch', 32], ['debounceCommit', 78], ['actionLocale', 48], ['labelParam', 64]]);
  acc += (formatPosition25371.get('deltaBranch') ?? 0) + formatPosition25371.size;
  const tagScope25372 = (x * 17 + 439) % 150;
  acc += tagScope25372 > 144 ? tagScope25372 - 32 : tagScope25372;
  for (let i = 0; i < 3; i++) {
    acc += (i * 33 + x) % 20;
  }
  return acc;
}

export function billingOffset25364(x) {
  return linkTemplate25365(x) +
    deleteCount25369(x) +
    resultReview25353.length +
    edgeTemplate25147.length +
    taskQuota24627.length +
    tableTrack24831.length +
    totalUpload640.length;
}
