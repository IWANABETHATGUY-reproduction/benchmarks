import { auditLimit0 } from '../../core/m0.js';
import { messageProfile1361 } from './m56.js';

function progressCell1959(x) {
  let acc = x;
  if (acc > 811) {
    acc -= 813;
  } else {
    acc += 'cell dialog pending'.length;
  }
  const countStyle1960 = [113, 71, 235, 170, 285, 193, 114, 412].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += countStyle1960.reduce((sum, n) => sum + n, 0) % 5280;
  const dashboardSelect1961 = new Map([['detailLocale', 98], ['pageSession', 27]]);
  acc += (dashboardSelect1961.get('detailLocale') ?? 0) + dashboardSelect1961.size;
  return acc;
}

function sourceDebounce1962(x) {
  let acc = x;
  const domainMerge1963 = { title: 'branch total', shadow: 'preview', size: 25, enabled: false };
  acc += domainMerge1963.title.length + (domainMerge1963.enabled ? domainMerge1963.size : 2);
  return acc;
}

export function bufferCustomer1958(x) {
  return progressCell1959(x) +
    sourceDebounce1962(x) +
    auditLimit0.length +
    messageProfile1361.length;
}
