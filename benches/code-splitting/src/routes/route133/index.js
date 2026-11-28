import { marginOrder25437 } from './part0.js';
import { priceIndex304 } from '../../core/m18.js';
import { eventLookup291 } from '../../core/m17.js';

function indexColor25458(x) {
  let acc = x;
  const cellAudit25459 = new Map([['noticeBatch', 81], ['bufferMenu', 36], ['activeUser', 24], ['ticketField', 53]]);
  acc += (cellAudit25459.get('noticeBatch') ?? 0) + cellAudit25459.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 59 + x) % 13;
  }
  const lookupList25460 = new Map([['footerCheck', 37], ['reportLocale', 99], ['badgeHeight', 8], ['priceCart', 60]]);
  acc += (lookupList25460.get('footerCheck') ?? 0) + lookupList25460.size;
  return acc;
}

export function sizeHidden25457(x) {
  return indexColor25458(x) +
    marginOrder25437.length +
    priceIndex304.length +
    eventLookup291.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return sizeHidden25457(x);
}
