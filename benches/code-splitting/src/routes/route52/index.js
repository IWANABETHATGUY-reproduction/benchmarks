import { clientDashboard13389 } from './part0.js';
import { themePayment195 } from '../../core/m13.js';

function dateStore13404(x) {
  let acc = x;
  const zoneTimer13405 = new Map([['stepScope', 90], ['blockNumber', 80], ['branchQueue', 46]]);
  acc += (zoneTimer13405.get('stepScope') ?? 0) + zoneTimer13405.size;
  if (acc > 2821) {
    acc -= 668;
  } else {
    acc += 'cursor data record'.length;
  }
  switch (x % 5) {
    case 0: acc += 98; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 73) >>> 0;
  }
  return acc;
}

function editorItem13406(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 69 + x) % 24;
  }
  if (acc > 1695) {
    acc -= 464;
  } else {
    acc += 'config balance frame'.length;
  }
  return acc;
}

export function trackCalendar13403(x) {
  return dateStore13404(x) +
    editorItem13406(x) +
    clientDashboard13389.length +
    themePayment195.length;
}

export default function render(x) {
  return trackCalendar13403(x);
}
