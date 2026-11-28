import { dataCancel23670 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { eventLookup291 } from '../../core/m17.js';

function pickerDebounce23682(x) {
  let acc = x;
  const entryBound23683 = [14, 431, 467, 440, 145].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += entryBound23683.reduce((sum, n) => sum + n, 0) % 6312;
  if (acc > 1027) {
    acc -= 999;
  } else {
    acc += 'detail count'.length;
  }
  const viewFlag23684 = new Map([['handlePage', 76], ['markerSheet', 30], ['draftAddress', 76], ['invoiceShift', 93]]);
  acc += (viewFlag23684.get('handlePage') ?? 0) + viewFlag23684.size;
  if (acc > 2890) {
    acc -= 993;
  } else {
    acc += 'contact query amount preview'.length;
  }
  return acc;
}

export function deviceSelect23681(x) {
  return pickerDebounce23682(x) +
    dataCancel23670.length +
    auditLimit0.length +
    eventLookup291.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return deviceSelect23681(x);
}
