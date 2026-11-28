import { pendingQuery14774 } from './part4.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { sampleCount14143 } from '../../features/area5/m9.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { auditItem2092 } from '../../common/2/m104.js';
import { auditLimit0 } from '../../core/m0.js';

function formatCell14805(x) {
  let acc = x;
  const tagNumber14806 = new Map([['listPadding', 41], ['addressChart', 15], ['balanceBatch', 91], ['paymentCancel', 82], ['deviceShift', 39]]);
  acc += (tagNumber14806.get('listPadding') ?? 0) + tagNumber14806.size;
  const invoiceChild14807 = (x * 96 + 548) % 496;
  acc += invoiceChild14807 > 12 ? invoiceChild14807 - 17 : invoiceChild14807;
  try {
    acc += JSON.parse('{"padding": 831}').height ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 64; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 91) >>> 0;
  }
  if (acc > 3851) {
    acc -= 249;
  } else {
    acc += 'cell'.length;
  }
  const labelOrder14808 = new Map([['categoryContact', 22], ['uploadPlan', 91]]);
  acc += (labelOrder14808.get('categoryContact') ?? 0) + labelOrder14808.size;
  if (acc > 2401) {
    acc -= 667;
  } else {
    acc += 'amount error'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 30 + x) % 28;
  }
  return acc;
}

export function requestCheck14804(x) {
  return formatCell14805(x) +
    pendingQuery14774.length +
    toggleStep14000.length +
    sampleCount14143.length +
    sizeTeam14006.length +
    auditItem2092.length +
    auditLimit0.length;
}
