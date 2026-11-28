import { dataInput29493 } from './part0.js';
import { countComment139 } from '../../core/m9.js';

function widthView29500(x) {
  let acc = x;
  const rateHeader29501 = [182, 366, 239, 69, 233].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += rateHeader29501.reduce((sum, n) => sum + n, 0) % 3053;
  switch (x % 3) {
    case 0: acc += 77; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 231) >>> 0;
  }
  const activeContact29502 = new Map([['sectionSeries', 91], ['childLink', 81], ['pointTicket', 56], ['visiblePage', 63]]);
  acc += (activeContact29502.get('sectionSeries') ?? 0) + activeContact29502.size;
  const itemCollapse29503 = new Map([['tokenInvoice', 26], ['screenCity', 59], ['numberPrimary', 72], ['batchScale', 20]]);
  acc += (itemCollapse29503.get('tokenInvoice') ?? 0) + itemCollapse29503.size;
  if (acc > 2313) {
    acc -= 179;
  } else {
    acc += 'version'.length;
  }
  return acc;
}

function memberParam29504(x) {
  let acc = x;
  const tableParent29505 = (x * 65 + 545) % 457;
  acc += tableParent29505 > 43 ? tableParent29505 - 12 : tableParent29505;
  return acc;
}

export function stepModel29499(x) {
  return widthView29500(x) +
    memberParam29504(x) +
    dataInput29493.length +
    countComment139.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return stepModel29499(x) + widget.default(x);
}
