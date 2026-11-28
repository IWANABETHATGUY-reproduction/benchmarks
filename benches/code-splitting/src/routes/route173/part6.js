import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { debounceThread29931 } from '../../features/area14/m4.js';
import { visibleContact29962 } from '../../features/area14/m6.js';
import { exportTrend737 } from '../../common/0/m11.js';
import { cursorToken87 } from '../../core/m5.js';

function detailQuota31007(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 27;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 12 + x) % 14;
  }
  try {
    acc += JSON.parse('{"menu": 269}').scale ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 39 + x) % 29;
  }
  if (acc > 2373) {
    acc -= 244;
  } else {
    acc += 'contact panel feature'.length;
  }
  return acc;
}

export function cityPosition31006(x) {
  return detailQuota31007(x) +
    dialogTooltip29882.length +
    debounceThread29931.length +
    visibleContact29962.length +
    exportTrend737.length +
    cursorToken87.length;
}
