import { filter as rxFilter } from 'rxjs';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function addressWidth11101(x) {
  let acc = x;
  const statusOption11102 = [131, 319, 11].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += statusOption11102.reduce((sum, n) => sum + n, 0) % 777;
  if (acc > 3269) {
    acc -= 470;
  } else {
    acc += 'child total select'.length;
  }
  try {
    acc += JSON.parse('{"confirm": 707}').request ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 72 + x) % 12;
  }
  if (acc > 305) {
    acc -= 904;
  } else {
    acc += 'commit list padding series'.length;
  }
  const titlePopup11103 = { title: 'size tab support visible', label: 'layout', size: 39, enabled: true };
  acc += titlePopup11103.title.length + (titlePopup11103.enabled ? titlePopup11103.size : 6);
  for (let i = 0; i < 4; i++) {
    acc += (i * 5 + x) % 23;
  }
  return acc;
}

function documentSample11104(x) {
  let acc = x;
  const scopeStatus11105 = [368, 433, 117, 466, 239].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += scopeStatus11105.reduce((sum, n) => sum + n, 0) % 4107;
  const cityLoader11106 = (x * 48 + 61) % 76;
  acc += cityLoader11106 > 92 ? cityLoader11106 - 6 : cityLoader11106;
  const closeLayout11107 = { title: 'card quota margin lookup lookup span', label: 'count', size: 11, enabled: true };
  acc += closeLayout11107.title.length + (closeLayout11107.enabled ? closeLayout11107.size : 6);
  switch (x % 3) {
    case 0: acc += 85; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 211) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 24 + x) % 13;
  }
  return acc;
}

function expandBadge11108(x) {
  let acc = x;
  const formatCart11109 = `summary document route ${x} position anchor block branch param`;
  acc += formatCart11109.length;
  return acc;
}

export function labelTask11100(x) {
  return addressWidth11101(x) +
    documentSample11104(x) +
    expandBadge11108(x) +
    rxFilter.length +
    auditLimit0.length +
    cartCategory631.length;
}
