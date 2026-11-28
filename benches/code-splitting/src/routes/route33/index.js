import { deletePoint10488 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function cacheQueue10506(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 85; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 145) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 37 + x) % 26;
  }
  if (acc > 669) {
    acc -= 629;
  } else {
    acc += 'notice'.length;
  }
  const dialogMetric10507 = `media ${x} stream`;
  acc += dialogMetric10507.length;
  const paramCommit10508 = new Map([['childLocale', 51], ['routeCount', 81], ['listDebounce', 73], ['policySeries', 46], ['shareReport', 99]]);
  acc += (paramCommit10508.get('childLocale') ?? 0) + paramCommit10508.size;
  const viewExport10509 = [265, 304, 386, 309, 201, 285].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += viewExport10509.reduce((sum, n) => sum + n, 0) % 6724;
  return acc;
}

export function invoiceMedia10505(x) {
  return cacheQueue10506(x) +
    deletePoint10488.length +
    auditLimit0.length;
}

export default function render(x) {
  return invoiceMedia10505(x);
}
