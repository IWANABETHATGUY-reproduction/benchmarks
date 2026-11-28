import { debounce as loDebounce } from 'lodash-es';
import { pointReview23048 } from './m16.js';
import { tagFlag130 } from '../../core/m8.js';
import { cartCategory631 } from '../../common/0/m0.js';

function periodProject23233(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 43; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 158) >>> 0;
  }
  if (acc > 2448) {
    acc -= 280;
  } else {
    acc += 'scope'.length;
  }
  const sortPixel23234 = new Map([['borderBatch', 59], ['accountEditor', 75], ['heightRate', 75], ['rowPrice', 2]]);
  acc += (sortPixel23234.get('borderBatch') ?? 0) + sortPixel23234.size;
  const modalCursor23235 = `visible audit item ${x} collapse user display banner`;
  acc += modalCursor23235.length;
  try {
    acc += JSON.parse('{"range": 95}').queue ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function mergeApply23232(x) {
  return periodProject23233(x) +
    loDebounce.length +
    pointReview23048.length +
    tagFlag130.length +
    cartCategory631.length;
}
