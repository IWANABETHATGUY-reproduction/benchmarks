import { primaryComment11463 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';

function focusCount11472(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"batch": 152}').folder ?? 6;
  } catch {
    acc -= 1;
  }
  const trendContact11473 = [62, 173, 106].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += trendContact11473.reduce((sum, n) => sum + n, 0) % 5322;
  const folderCart11474 = new Map([['searchSearch', 78], ['rangeSupport', 9]]);
  acc += (folderCart11474.get('searchSearch') ?? 0) + folderCart11474.size;
  switch (x % 5) {
    case 0: acc += 95; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 53) >>> 0;
  }
  return acc;
}

export function scheduleIndex11471(x) {
  return focusCount11472(x) +
    primaryComment11463.length +
    sizeCell8.length;
}

export default function render(x) {
  return scheduleIndex11471(x);
}
