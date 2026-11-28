import { partition as loPartition, debounce as loDebounce } from 'lodash-es';
import { auditLimit0 } from '../../core/m0.js';
import { sizeCell8 } from '../../core/m1.js';
import { exportTrend737 } from './m11.js';

function editorVersion763(x) {
  let acc = x;
  const addressPrimary764 = [344, 372, 334, 100, 34, 361].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += addressPrimary764.reduce((sum, n) => sum + n, 0) % 6074;
  switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 238) >>> 0;
  }
  try {
    acc += JSON.parse('{"commit": 140}').border ?? 3;
  } catch {
    acc -= 1;
  }
  const ownerZone765 = (x * 78 + 811) % 37;
  acc += ownerZone765 > 157 ? ownerZone765 - 17 : ownerZone765;
  try {
    acc += JSON.parse('{"apply": 101}').user ?? 9;
  } catch {
    acc -= 1;
  }
  const workspaceCell766 = [190, 173, 440, 316, 193, 60, 393, 145].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += workspaceCell766.reduce((sum, n) => sum + n, 0) % 8882;
  try {
    acc += JSON.parse('{"cell": 445}').shadow ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function detailCursor762(x) {
  return editorVersion763(x) +
    loPartition.length +
    loDebounce.length +
    auditLimit0.length +
    sizeCell8.length +
    exportTrend737.length;
}
