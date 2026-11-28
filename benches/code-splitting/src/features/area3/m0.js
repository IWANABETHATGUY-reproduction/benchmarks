import { debounceTime as rxDebounceTime, map as rxMap } from 'rxjs';
import { auditLimit0 } from '../../core/m0.js';

function bufferTable10579(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 199) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 49; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 99) >>> 0;
  }
  const configStatus10580 = (x * 17 + 266) % 289;
  acc += configStatus10580 > 68 ? configStatus10580 - 7 : configStatus10580;
  return acc;
}

export function confirmBatch10578(x) {
  return bufferTable10579(x) +
    rxDebounceTime.length +
    rxMap.length +
    auditLimit0.length;
}
