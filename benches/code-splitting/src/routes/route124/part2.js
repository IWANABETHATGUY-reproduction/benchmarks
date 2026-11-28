import { ticketParam22999 } from '../../features/area10/m12.js';
import { uploadPayment22836 } from '../../features/area10/m1.js';
import { pendingInvoice23176 } from '../../features/area10/m23.js';

function sessionAnchor23874(x) {
  let acc = x;
  const reportAudit23875 = `model role audit metric schedule ${x} route`;
  acc += reportAudit23875.length;
  const primaryCity23876 = (x * 22 + 892) % 412;
  acc += primaryCity23876 > 35 ? primaryCity23876 - 29 : primaryCity23876;
  const pageCaption23877 = [141, 408, 432].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += pageCaption23877.reduce((sum, n) => sum + n, 0) % 3853;
  return acc;
}

function monthSession23878(x) {
  let acc = x;
  if (acc > 2416) {
    acc -= 244;
  } else {
    acc += 'model child size policy'.length;
  }
  const fileQuota23879 = `handle ${x} error panel version toggle range`;
  acc += fileQuota23879.length;
  const contentCode23880 = new Map([['editorDialog', 53], ['inputPrimary', 72]]);
  acc += (contentCode23880.get('editorDialog') ?? 0) + contentCode23880.size;
  const profileQuery23881 = [285, 246, 14, 55].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += profileQuery23881.reduce((sum, n) => sum + n, 0) % 3141;
  const panelCode23882 = [15, 197, 219, 31, 263, 145].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += panelCode23882.reduce((sum, n) => sum + n, 0) % 435;
  return acc;
}

function menuCart23883(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 32 + x) % 9;
  }
  const resultCity23884 = (x * 16 + 484) % 465;
  acc += resultCity23884 > 111 ? resultCity23884 - 48 : resultCity23884;
  if (acc > 1105) {
    acc -= 692;
  } else {
    acc += 'code offset'.length;
  }
  const seriesEdge23885 = [53, 97, 361, 70, 105, 241, 35].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += seriesEdge23885.reduce((sum, n) => sum + n, 0) % 8956;
  const rowMedia23886 = (x * 43 + 225) % 424;
  acc += rowMedia23886 > 92 ? rowMedia23886 - 40 : rowMedia23886;
  return acc;
}

function limitCache23887(x) {
  let acc = x;
  const dateList23888 = { title: 'model calendar workspace', payment: 'code', size: 40, enabled: false };
  acc += dateList23888.title.length + (dateList23888.enabled ? dateList23888.size : 2);
  const handlePoint23889 = (x * 70 + 882) % 471;
  acc += handlePoint23889 > 190 ? handlePoint23889 - 10 : handlePoint23889;
  const timerButton23890 = [272, 243, 350, 480, 320, 401].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += timerButton23890.reduce((sum, n) => sum + n, 0) % 6759;
  const exportFocus23891 = `preview layout payment ${x} setting audit vendor flag`;
  acc += exportFocus23891.length;
  return acc;
}

export function badgeMerge23873(x) {
  return sessionAnchor23874(x) +
    monthSession23878(x) +
    menuCart23883(x) +
    limitCache23887(x) +
    ticketParam22999.length +
    uploadPayment22836.length +
    pendingInvoice23176.length;
}
