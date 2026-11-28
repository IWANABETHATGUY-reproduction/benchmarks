import { sessionVersion10581 } from './m1.js';
import { itemMerge10737 } from './m8.js';
import { priceIndex304 } from '../../core/m18.js';

function uploadInput11188(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 56; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 238) >>> 0;
  }
  const captionMetric11189 = (x * 60 + 372) % 454;
  acc += captionMetric11189 > 163 ? captionMetric11189 - 47 : captionMetric11189;
  const entryPrice11190 = [325, 375, 188, 71, 28, 153, 282].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += entryPrice11190.reduce((sum, n) => sum + n, 0) % 8208;
  return acc;
}

export function orderSection11187(x) {
  return uploadInput11188(x) +
    sessionVersion10581.length +
    itemMerge10737.length +
    priceIndex304.length;
}
