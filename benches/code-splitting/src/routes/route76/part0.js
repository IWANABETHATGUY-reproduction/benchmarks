import { widthTask16826 } from './part1.js';
import { pageEmail15718 } from '../../features/area6/m1.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { hoverClient658 } from '../../common/0/m4.js';
import { expandFeature24 } from '../../core/m2.js';

function popupIndex16835(x) {
  let acc = x;
  const hoverDebounce16836 = (x * 62 + 693) % 77;
  acc += hoverDebounce16836 > 12 ? hoverDebounce16836 - 40 : hoverDebounce16836;
  const boundCursor16837 = (x * 51 + 349) % 230;
  acc += boundCursor16837 > 29 ? boundCursor16837 - 9 : boundCursor16837;
  if (acc > 1690) {
    acc -= 744;
  } else {
    acc += 'point layout cursor'.length;
  }
  const targetConfirm16838 = [459, 333, 139].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += targetConfirm16838.reduce((sum, n) => sum + n, 0) % 9091;
  switch (x % 5) {
    case 0: acc += 72; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 240) >>> 0;
  }
  try {
    acc += JSON.parse('{"cursor": 806}').scale ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"row": 513}').page ?? 3;
  } catch {
    acc -= 1;
  }
  const channelFlag16839 = new Map([['paymentBatch', 27], ['inputRate', 18], ['scheduleHandle', 55], ['layoutScope', 50], ['sourceLimit', 10]]);
  acc += (channelFlag16839.get('paymentBatch') ?? 0) + channelFlag16839.size;
  return acc;
}

export function borderToken16834(x) {
  return popupIndex16835(x) +
    widthTask16826.length +
    pageEmail15718.length +
    noticeStatus15708.length +
    hoverClient658.length +
    expandFeature24.length;
}
