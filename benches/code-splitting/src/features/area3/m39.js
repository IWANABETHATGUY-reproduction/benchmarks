import { channelCache10590 } from './m2.js';
import { expandFeature24 } from '../../core/m2.js';

function sheetTrend11204(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 46 + x) % 28;
  }
  const edgeDate11205 = `branch focus billing ${x} table`;
  acc += edgeDate11205.length;
  const inputChart11206 = { title: 'user format action frame span', page: 'picker', size: 61, enabled: true };
  acc += inputChart11206.title.length + (inputChart11206.enabled ? inputChart11206.size : 5);
  const addressBuffer11207 = (x * 86 + 622) % 104;
  acc += addressBuffer11207 > 160 ? addressBuffer11207 - 14 : addressBuffer11207;
  if (acc > 1942) {
    acc -= 594;
  } else {
    acc += 'index slot target'.length;
  }
  return acc;
}

export function headerImage11203(x) {
  return sheetTrend11204(x) +
    channelCache10590.length +
    expandFeature24.length;
}
