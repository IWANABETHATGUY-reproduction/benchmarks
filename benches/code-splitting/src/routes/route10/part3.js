import { hiddenValue7210 } from './part4.js';
import { searchMedia5419 } from '../../features/area0/m4.js';
import { captionLookup5553 } from '../../features/area0/m14.js';
import { profileChart5404 } from '../../features/area0/m2.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { exportTrend737 } from '../../common/0/m11.js';

function sourceMode7233(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 15; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 68) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 66 + x) % 17;
  }
  switch (x % 3) {
    case 0: acc += 48; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 97) >>> 0;
  }
  try {
    acc += JSON.parse('{"pending": 743}').score ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function tableCalendar7234(x) {
  let acc = x;
  const marginDate7235 = new Map([['tooltipBlock', 97], ['configDebounce', 24], ['tagRoute', 64]]);
  acc += (marginDate7235.get('tooltipBlock') ?? 0) + marginDate7235.size;
  switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 8) >>> 0;
  }
  const cartBilling7236 = (x * 49 + 533) % 159;
  acc += cartBilling7236 > 78 ? cartBilling7236 - 21 : cartBilling7236;
  return acc;
}

export function auditPeriod7232(x) {
  return sourceMode7233(x) +
    tableCalendar7234(x) +
    hiddenValue7210.length +
    searchMedia5419.length +
    captionLookup5553.length +
    profileChart5404.length +
    featureHistory5386.length +
    exportTrend737.length;
}
