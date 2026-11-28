import { sizeCell8 } from '../../core/m1.js';
import { hoverClient658 } from '../../common/0/m4.js';

function iconAction28721(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"metric": 42}').score ?? 2;
  } catch {
    acc -= 1;
  }
  const threadPolicy28722 = (x * 58 + 777) % 447;
  acc += threadPolicy28722 > 55 ? threadPolicy28722 - 49 : threadPolicy28722;
  return acc;
}

export function loaderHandle28720(x) {
  return iconAction28721(x) +
    sizeCell8.length +
    hoverClient658.length;
}
