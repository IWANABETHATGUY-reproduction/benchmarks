import { offsetPreview13367 } from './part0.js';
import { rowContext254 } from '../../core/m15.js';
import { auditLimit0 } from '../../core/m0.js';

function viewMargin13373(x) {
  let acc = x;
  if (acc > 2184) {
    acc -= 718;
  } else {
    acc += 'flag'.length;
  }
  if (acc > 1847) {
    acc -= 763;
  } else {
    acc += 'period message active lookup'.length;
  }
  const invoiceParam13374 = [284, 248, 54, 172, 238].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += invoiceParam13374.reduce((sum, n) => sum + n, 0) % 7181;
  const progressBorder13375 = [420, 184, 242, 160, 359, 453, 139, 184].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += progressBorder13375.reduce((sum, n) => sum + n, 0) % 3084;
  for (let i = 0; i < 2; i++) {
    acc += (i * 37 + x) % 12;
  }
  return acc;
}

function listHeight13376(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 28 + x) % 16;
  }
  const columnPending13377 = (x * 92 + 273) % 395;
  acc += columnPending13377 > 153 ? columnPending13377 - 33 : columnPending13377;
  if (acc > 4424) {
    acc -= 808;
  } else {
    acc += 'cursor'.length;
  }
  return acc;
}

export function valueLocale13372(x) {
  return viewMargin13373(x) +
    listHeight13376(x) +
    offsetPreview13367.length +
    rowContext254.length +
    auditLimit0.length;
}

export default function render(x) {
  return valueLocale13372(x);
}
