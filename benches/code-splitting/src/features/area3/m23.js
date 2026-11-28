import { confirmBatch10578 } from './m0.js';
import { layoutMargin119 } from '../../core/m7.js';

function uploadDialog10957(x) {
  let acc = x;
  const digestRule10958 = [197, 82, 38, 487].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += digestRule10958.reduce((sum, n) => sum + n, 0) % 8004;
  if (acc > 2228) {
    acc -= 851;
  } else {
    acc += 'queue display rule'.length;
  }
  return acc;
}

export function windowPath10956(x) {
  return uploadDialog10957(x) +
    confirmBatch10578.length +
    layoutMargin119.length;
}
