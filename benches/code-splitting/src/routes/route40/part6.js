import { themePeriod10976 } from '../../features/area3/m25.js';
import { confirmCalendar10816 } from '../../features/area3/m14.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function pointToggle11557(x) {
  let acc = x;
  const clusterProgress11558 = [69, 436, 430, 500, 45, 122, 289, 351].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += clusterProgress11558.reduce((sum, n) => sum + n, 0) % 6033;
  const paymentError11559 = new Map([['balanceEntry', 56], ['dateDate', 80], ['configFilter', 11], ['bufferMode', 60], ['userContact', 3]]);
  acc += (paymentError11559.get('balanceEntry') ?? 0) + paymentError11559.size;
  const categoryTag11560 = [434, 220, 62].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += categoryTag11560.reduce((sum, n) => sum + n, 0) % 2729;
  switch (x % 3) {
    case 0: acc += 96; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 137) >>> 0;
  }
  return acc;
}

export function toggleList11556(x) {
  return pointToggle11557(x) +
    themePeriod10976.length +
    confirmCalendar10816.length +
    screenAnchor645.length;
}
