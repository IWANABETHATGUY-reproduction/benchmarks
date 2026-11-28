import { keyBy as loKeyBy, merge as loMerge } from 'lodash-es';
import { confirmSlot53 } from '../../core/m3.js';

function addressWindow1808(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 28; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 207) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 77; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 205) >>> 0;
  }
  try {
    acc += JSON.parse('{"input": 974}').file ?? 5;
  } catch {
    acc -= 1;
  }
  const zoneRow1809 = `margin mode close ${x} dashboard address address range locale`;
  acc += zoneRow1809.length;
  return acc;
}

export function timerTheme1807(x) {
  return addressWindow1808(x) +
    loKeyBy.length +
    loMerge.length +
    confirmSlot53.length;
}
