import { dialogIcon22247 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { expandFeature24 } from '../../core/m2.js';

function pickerResult22252(x) {
  let acc = x;
  const invoiceTab22253 = `link offset field footer device ${x} price active progress account progress`;
  acc += invoiceTab22253.length;
  return acc;
}

export function exportOffset22251(x) {
  return pickerResult22252(x) +
    dialogIcon22247.length +
    auditLimit0.length +
    expandFeature24.length;
}

export default function render(x) {
  return exportOffset22251(x);
}
