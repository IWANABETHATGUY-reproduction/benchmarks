import { isEqual as loIsEqual } from 'lodash-es';
import { uploadPayment22836 } from './m1.js';
import { auditAccount22811 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';

function billingSheet23511(x) {
  let acc = x;
  const taskColumn23512 = new Map([['checkOwner', 89], ['commentBuffer', 62], ['customerScore', 10]]);
  acc += (taskColumn23512.get('checkOwner') ?? 0) + taskColumn23512.size;
  const cardMode23513 = new Map([['iconIndex', 17], ['blockTask', 16], ['paramMonth', 60], ['modelSample', 63]]);
  acc += (cardMode23513.get('iconIndex') ?? 0) + cardMode23513.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 73 + x) % 16;
  }
  const stepFolder23514 = (x * 51 + 551) % 132;
  acc += stepFolder23514 > 71 ? stepFolder23514 - 20 : stepFolder23514;
  switch (x % 3) {
    case 0: acc += 62; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 231) >>> 0;
  }
  const limitAmount23515 = new Map([['assetRange', 67], ['paramFooter', 63]]);
  acc += (limitAmount23515.get('assetRange') ?? 0) + limitAmount23515.size;
  switch (x % 3) {
    case 0: acc += 55; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 180) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 24 + x) % 14;
  }
  const projectProject23516 = [369, 437, 76].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += projectProject23516.reduce((sum, n) => sum + n, 0) % 9244;
  return acc;
}

function scoreBilling23517(x) {
  let acc = x;
  const cacheWidth23518 = new Map([['indexShift', 90], ['errorQuota', 62], ['lookupCode', 96]]);
  acc += (cacheWidth23518.get('indexShift') ?? 0) + cacheWidth23518.size;
  const badgeFrame23519 = [53, 283, 15, 168, 0, 253, 456, 301].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += badgeFrame23519.reduce((sum, n) => sum + n, 0) % 4312;
  const dateDisplay23520 = [94, 298, 61, 399, 352, 415, 152].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += dateDisplay23520.reduce((sum, n) => sum + n, 0) % 5187;
  try {
    acc += JSON.parse('{"section": 111}').media ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function tokenOffset23510(x) {
  return billingSheet23511(x) +
    scoreBilling23517(x) +
    loIsEqual.length +
    uploadPayment22836.length +
    auditAccount22811.length +
    sizeCell8.length;
}
