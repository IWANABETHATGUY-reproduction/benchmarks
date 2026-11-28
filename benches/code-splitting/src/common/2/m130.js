import { auditLimit0 } from '../../core/m0.js';
import { eventLookup291 } from '../../core/m17.js';

function parentPath2534(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"param": 340}').project ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 49 + x) % 26;
  }
  if (acc > 4719) {
    acc -= 532;
  } else {
    acc += 'contact task view batch'.length;
  }
  const rowStatus2535 = new Map([['stepCluster', 4], ['viewSample', 90], ['closeCalendar', 87], ['resultCode', 23]]);
  acc += (rowStatus2535.get('stepCluster') ?? 0) + rowStatus2535.size;
  return acc;
}

function summaryLoader2536(x) {
  let acc = x;
  if (acc > 3279) {
    acc -= 611;
  } else {
    acc += 'calendar domain hidden title'.length;
  }
  const trackTemplate2537 = { title: 'limit feature result', sort: 'window', size: 41, enabled: false };
  acc += trackTemplate2537.title.length + (trackTemplate2537.enabled ? trackTemplate2537.size : 9);
  const layoutBorder2538 = new Map([['commitParent', 43], ['imageInvoice', 50], ['spanBanner', 17], ['titleBlock', 87]]);
  acc += (layoutBorder2538.get('commitParent') ?? 0) + layoutBorder2538.size;
  const clusterPosition2539 = [36, 36, 387, 334, 100, 216, 259].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += clusterPosition2539.reduce((sum, n) => sum + n, 0) % 548;
  switch (x % 3) {
    case 0: acc += 61; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 38) >>> 0;
  }
  const accountOrder2540 = new Map([['configShare', 28], ['footerMarker', 59], ['reviewOffset', 29]]);
  acc += (accountOrder2540.get('configShare') ?? 0) + accountOrder2540.size;
  return acc;
}

function dialogChannel2541(x) {
  let acc = x;
  const rangeContact2542 = { title: 'margin height parent', file: 'total', size: 30, enabled: true };
  acc += rangeContact2542.title.length + (rangeContact2542.enabled ? rangeContact2542.size : 2);
  for (let i = 0; i < 2; i++) {
    acc += (i * 25 + x) % 19;
  }
  return acc;
}

export function policyTotal2533(x) {
  return parentPath2534(x) +
    summaryLoader2536(x) +
    dialogChannel2541(x) +
    auditLimit0.length +
    eventLookup291.length;
}
