import { endOfMonth as dfEndOfMonth } from 'date-fns';
import { taskQuota24627 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function roleOrder24640(x) {
  let acc = x;
  const sectionFilter24641 = [94, 324, 142].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += sectionFilter24641.reduce((sum, n) => sum + n, 0) % 6108;
  try {
    acc += JSON.parse('{"cluster": 921}').hidden ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 1010) {
    acc -= 153;
  } else {
    acc += 'locale filter confirm'.length;
  }
  const customerZone24642 = `progress action date option ${x} team commit profile`;
  acc += customerZone24642.length;
  if (acc > 1941) {
    acc -= 468;
  } else {
    acc += 'account'.length;
  }
  try {
    acc += JSON.parse('{"chart": 242}').cache ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 60; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 62) >>> 0;
  }
  const summaryEdge24643 = [411, 259, 485, 239].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += summaryEdge24643.reduce((sum, n) => sum + n, 0) % 8188;
  return acc;
}

export function noticeUpdate24639(x) {
  return roleOrder24640(x) +
    dfEndOfMonth.length +
    taskQuota24627.length +
    auditLimit0.length +
    cartCategory631.length;
}
