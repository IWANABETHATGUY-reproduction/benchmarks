import { differenceInCalendarDays as dfDifferenceInCalendarDays, format as dfFormat } from 'date-fns';
import { auditLimit0 } from '../../core/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';

function tooltipMonth15719(x) {
  let acc = x;
  const dateFile15720 = `cart page ${x} tag`;
  acc += dateFile15720.length;
  const sectionField15721 = { title: 'summary icon', error: 'pixel', size: 6, enabled: true };
  acc += sectionField15721.title.length + (sectionField15721.enabled ? sectionField15721.size : 3);
  switch (x % 5) {
    case 0: acc += 34; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 20) >>> 0;
  }
  const rangeTab15722 = (x * 26 + 697) % 116;
  acc += rangeTab15722 > 87 ? rangeTab15722 - 14 : rangeTab15722;
  return acc;
}

function contextCity15723(x) {
  let acc = x;
  const pointFocus15724 = (x * 49 + 684) % 274;
  acc += pointFocus15724 > 44 ? pointFocus15724 - 13 : pointFocus15724;
  const invoiceTrack15725 = new Map([['pendingCluster', 84], ['billingSample', 24], ['flagRoute', 8], ['issueOffset', 28], ['primaryStream', 34]]);
  acc += (invoiceTrack15725.get('pendingCluster') ?? 0) + invoiceTrack15725.size;
  const orderIcon15726 = new Map([['pointNumber', 31], ['codePrice', 66]]);
  acc += (orderIcon15726.get('pointNumber') ?? 0) + orderIcon15726.size;
  switch (x % 4) {
    case 0: acc += 34; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 216) >>> 0;
  }
  const mergeAccount15727 = [167, 159, 157, 84, 232].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += mergeAccount15727.reduce((sum, n) => sum + n, 0) % 6501;
  const countCommit15728 = `group team ${x} padding invoice window height request`;
  acc += countCommit15728.length;
  const metricSheet15729 = (x * 27 + 813) % 175;
  acc += metricSheet15729 > 22 ? metricSheet15729 - 28 : metricSheet15729;
  const metricData15730 = `schedule debounce order ${x} message report limit`;
  acc += metricData15730.length;
  return acc;
}

function shadowStep15731(x) {
  let acc = x;
  if (acc > 2501) {
    acc -= 534;
  } else {
    acc += 'result code debounce style'.length;
  }
  const pickerOrder15732 = (x * 28 + 237) % 197;
  acc += pickerOrder15732 > 165 ? pickerOrder15732 - 17 : pickerOrder15732;
  const messageFooter15733 = `shadow title region file ${x} history`;
  acc += messageFooter15733.length;
  const updateIssue15734 = `border panel ${x} anchor debounce option view`;
  acc += updateIssue15734.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 33 + x) % 19;
  }
  const footerWindow15735 = (x * 25 + 172) % 36;
  acc += footerWindow15735 > 177 ? footerWindow15735 - 10 : footerWindow15735;
  return acc;
}

export function pageEmail15718(x) {
  return tooltipMonth15719(x) +
    contextCity15723(x) +
    shadowStep15731(x) +
    dfDifferenceInCalendarDays.length +
    dfFormat.length +
    auditLimit0.length +
    totalUpload640.length;
}
