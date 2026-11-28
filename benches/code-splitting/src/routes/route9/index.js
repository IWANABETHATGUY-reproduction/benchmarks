import { bannerTheme7164 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';

function pointDate7175(x) {
  let acc = x;
  const cacheContent7176 = { title: 'upload slot review mode width active', shift: 'schedule', size: 23, enabled: true };
  acc += cacheContent7176.title.length + (cacheContent7176.enabled ? cacheContent7176.size : 5);
  if (acc > 2239) {
    acc -= 287;
  } else {
    acc += 'tooltip'.length;
  }
  try {
    acc += JSON.parse('{"branch": 613}').schedule ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function cancelBatch7174(x) {
  return pointDate7175(x) +
    bannerTheme7164.length +
    sizeCell8.length;
}

export default function render(x) {
  return cancelBatch7174(x);
}
