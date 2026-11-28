import { recordDetail23584 } from './part3.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { pickerParent23119 } from '../../features/area10/m18.js';
import { uploadPayment22836 } from '../../features/area10/m1.js';
import { teamFrame689 } from '../../common/0/m8.js';

function countWorkspace23597(x) {
  let acc = x;
  const dateRegion23598 = new Map([['shareSource', 84], ['applySetting', 34], ['displaySummary', 93]]);
  acc += (dateRegion23598.get('shareSource') ?? 0) + dateRegion23598.size;
  const rowIcon23599 = { title: 'track issue', delta: 'message', size: 41, enabled: false };
  acc += rowIcon23599.title.length + (rowIcon23599.enabled ? rowIcon23599.size : 7);
  if (acc > 2974) {
    acc -= 522;
  } else {
    acc += 'cluster'.length;
  }
  const shadowSection23600 = [231, 37, 19].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += shadowSection23600.reduce((sum, n) => sum + n, 0) % 4466;
  const summaryPicker23601 = { title: 'source action select step popup picker', frame: 'content', size: 40, enabled: false };
  acc += summaryPicker23601.title.length + (summaryPicker23601.enabled ? summaryPicker23601.size : 5);
  switch (x % 4) {
    case 0: acc += 96; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 170) >>> 0;
  }
  return acc;
}

function displayRegion23602(x) {
  let acc = x;
  if (acc > 3904) {
    acc -= 164;
  } else {
    acc += 'task primary sheet locale'.length;
  }
  const clientNotice23603 = `query ${x} zone source editor`;
  acc += clientNotice23603.length;
  return acc;
}

export function valueCollapse23596(x) {
  return countWorkspace23597(x) +
    displayRegion23602(x) +
    recordDetail23584.length +
    auditAccount22811.length +
    pickerParent23119.length +
    uploadPayment22836.length +
    teamFrame689.length;
}
