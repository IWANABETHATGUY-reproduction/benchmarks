import { sizeCell8 } from '../../core/m1.js';
import { countComment139 } from '../../core/m9.js';
import { drawerMargin665 } from './m5.js';

function historyCart923(x) {
  let acc = x;
  const periodCell924 = { title: 'total cursor', progress: 'title', size: 5, enabled: true };
  acc += periodCell924.title.length + (periodCell924.enabled ? periodCell924.size : 2);
  const applySetting925 = [444, 262, 165, 273, 462, 15].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += applySetting925.reduce((sum, n) => sum + n, 0) % 5184;
  try {
    acc += JSON.parse('{"model": 14}').list ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function paramReview922(x) {
  return historyCart923(x) +
    sizeCell8.length +
    countComment139.length +
    drawerMargin665.length;
}
