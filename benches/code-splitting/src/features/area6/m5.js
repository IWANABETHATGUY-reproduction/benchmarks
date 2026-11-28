import { subMonths as dfSubMonths, startOfWeek as dfStartOfWeek, format as dfFormat } from 'date-fns';
import { noticeStatus15708 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';
import { layoutList1217 } from '../../common/0/m44.js';

function numberTitle15773(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 63; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 236) >>> 0;
  }
  if (acc > 671) {
    acc -= 836;
  } else {
    acc += 'modal slot'.length;
  }
  const tableMonth15774 = { title: 'style notice rate', month: 'progress', size: 7, enabled: false };
  acc += tableMonth15774.title.length + (tableMonth15774.enabled ? tableMonth15774.size : 4);
  try {
    acc += JSON.parse('{"invoice": 442}').option ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 1; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 157) >>> 0;
  }
  try {
    acc += JSON.parse('{"hidden": 316}').hidden ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function cacheBound15772(x) {
  return numberTitle15773(x) +
    dfSubMonths.length +
    dfStartOfWeek.length +
    dfFormat.length +
    noticeStatus15708.length +
    auditLimit0.length +
    layoutList1217.length;
}
