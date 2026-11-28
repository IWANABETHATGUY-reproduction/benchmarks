import { localeHistory23654 } from './part2.js';
import { viewSeries22849 } from '../../features/area10/m2.js';
import { uploadPayment22836 } from '../../features/area10/m1.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { threadStore22866 } from '../../features/area10/m4.js';

function issueChart23663(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"region": 51}').filter ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 16; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 210) >>> 0;
  }
  const cancelOption23664 = `select ${x} progress sample`;
  acc += cancelOption23664.length;
  return acc;
}

function queryMonth23665(x) {
  let acc = x;
  const pendingLayout23666 = (x * 6 + 686) % 235;
  acc += pendingLayout23666 > 196 ? pendingLayout23666 - 29 : pendingLayout23666;
  const confirmDetail23667 = `menu month ${x} rate file`;
  acc += confirmDetail23667.length;
  switch (x % 5) {
    case 0: acc += 36; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 130) >>> 0;
  }
  const sourceDialog23668 = new Map([['offsetTask', 1], ['recordTitle', 40], ['parentImage', 50]]);
  acc += (sourceDialog23668.get('offsetTask') ?? 0) + sourceDialog23668.size;
  const listPadding23669 = new Map([['layoutDraft', 11], ['entryItem', 45], ['accountDashboard', 87], ['invoiceStream', 69], ['modalTitle', 3]]);
  acc += (listPadding23669.get('layoutDraft') ?? 0) + listPadding23669.size;
  return acc;
}

export function selectColumn23662(x) {
  return issueChart23663(x) +
    queryMonth23665(x) +
    localeHistory23654.length +
    viewSeries22849.length +
    uploadPayment22836.length +
    auditAccount22811.length +
    threadStore22866.length;
}
