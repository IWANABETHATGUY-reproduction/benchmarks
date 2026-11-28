import { partition as loPartition, groupBy as loGroupBy } from 'lodash-es';
import { auditAccount22811 } from './m0.js';
import { uploadPayment22836 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';

function clientCategory22867(x) {
  let acc = x;
  const blockChart22868 = `tab entry code ${x} workspace`;
  acc += blockChart22868.length;
  try {
    acc += JSON.parse('{"date": 934}').image ?? 2;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 29; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 58) >>> 0;
  }
  return acc;
}

function userPlan22869(x) {
  let acc = x;
  if (acc > 4666) {
    acc -= 832;
  } else {
    acc += 'view display'.length;
  }
  switch (x % 4) {
    case 0: acc += 88; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 91) >>> 0;
  }
  return acc;
}

export function threadStore22866(x) {
  return clientCategory22867(x) +
    userPlan22869(x) +
    loPartition.length +
    loGroupBy.length +
    auditAccount22811.length +
    uploadPayment22836.length +
    auditLimit0.length;
}
