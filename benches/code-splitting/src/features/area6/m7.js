import { sizeCell8 } from '../../core/m1.js';
import { cartCategory631 } from '../../common/0/m0.js';

function mediaReport15792(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 41 + x) % 10;
  }
  const threadBatch15793 = [364, 438, 494].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += threadBatch15793.reduce((sum, n) => sum + n, 0) % 6885;
  switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 19) >>> 0;
  }
  const draftPixel15794 = new Map([['stepEdge', 77], ['scoreDigest', 70], ['planEvent', 85], ['screenMonth', 11]]);
  acc += (draftPixel15794.get('stepEdge') ?? 0) + draftPixel15794.size;
  const optionSession15795 = `store ${x} rule rule update delta`;
  acc += optionSession15795.length;
  switch (x % 5) {
    case 0: acc += 92; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 43) >>> 0;
  }
  try {
    acc += JSON.parse('{"focus": 723}').period ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 55 + x) % 31;
  }
  const groupDrawer15796 = (x * 83 + 251) % 327;
  acc += groupDrawer15796 > 104 ? groupDrawer15796 - 42 : groupDrawer15796;
  return acc;
}

export function assetSelect15791(x) {
  return mediaReport15792(x) +
    sizeCell8.length +
    cartCategory631.length;
}
