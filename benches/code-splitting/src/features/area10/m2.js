import { uploadPayment22836 } from './m1.js';
import { scheduleEditor116 } from '../../core/m6.js';

function childChannel22850(x) {
  let acc = x;
  if (acc > 1205) {
    acc -= 872;
  } else {
    acc += 'section'.length;
  }
  const contentCode22851 = [124, 264, 14].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += contentCode22851.reduce((sum, n) => sum + n, 0) % 5898;
  const primaryParam22852 = new Map([['statusBanner', 65], ['calendarDialog', 38]]);
  acc += (primaryParam22852.get('statusBanner') ?? 0) + primaryParam22852.size;
  const cartDevice22853 = `number table folder ${x} hover`;
  acc += cartDevice22853.length;
  const searchColor22854 = [464, 119, 290, 440, 392, 4, 125].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += searchColor22854.reduce((sum, n) => sum + n, 0) % 2932;
  const trendQueue22855 = (x * 48 + 666) % 55;
  acc += trendQueue22855 > 15 ? trendQueue22855 - 1 : trendQueue22855;
  if (acc > 590) {
    acc -= 930;
  } else {
    acc += 'debounce'.length;
  }
  return acc;
}

export function viewSeries22849(x) {
  return childChannel22850(x) +
    uploadPayment22836.length +
    scheduleEditor116.length;
}
