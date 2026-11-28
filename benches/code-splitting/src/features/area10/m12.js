import { uploadPayment22836 } from './m1.js';
import { eventDisplay156 } from '../../core/m10.js';
import { columnScale767 } from '../../common/0/m13.js';

function columnSeries23000(x) {
  let acc = x;
  const modeSeries23001 = (x * 86 + 655) % 43;
  acc += modeSeries23001 > 133 ? modeSeries23001 - 23 : modeSeries23001;
  const spanDrawer23002 = (x * 14 + 977) % 301;
  acc += spanDrawer23002 > 25 ? spanDrawer23002 - 12 : spanDrawer23002;
  const progressPixel23003 = { title: 'schedule margin slot', billing: 'device', size: 15, enabled: true };
  acc += progressPixel23003.title.length + (progressPixel23003.enabled ? progressPixel23003.size : 5);
  const orderCommit23004 = [294, 211, 166, 397, 348, 63, 228, 255].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += orderCommit23004.reduce((sum, n) => sum + n, 0) % 1341;
  const regionFilter23005 = new Map([['addressSection', 65], ['metricEntry', 96]]);
  acc += (regionFilter23005.get('addressSection') ?? 0) + regionFilter23005.size;
  const heightCode23006 = { title: 'focus confirm visible', route: 'contact', size: 23, enabled: false };
  acc += heightCode23006.title.length + (heightCode23006.enabled ? heightCode23006.size : 6);
  const contextDisplay23007 = [261, 489, 115, 4, 259, 135, 493].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += contextDisplay23007.reduce((sum, n) => sum + n, 0) % 2428;
  return acc;
}

function primaryBuffer23008(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 28;
  }
  if (acc > 651) {
    acc -= 398;
  } else {
    acc += 'address close range city'.length;
  }
  if (acc > 3185) {
    acc -= 844;
  } else {
    acc += 'task account score value'.length;
  }
  const noticeTheme23009 = `data hover ${x} thread history share email format`;
  acc += noticeTheme23009.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 58 + x) % 18;
  }
  return acc;
}

function batchHidden23010(x) {
  let acc = x;
  const scopeChannel23011 = new Map([['formatChart', 23], ['marginOwner', 49], ['markerUpdate', 59], ['errorBuffer', 54], ['routeDigest', 18]]);
  acc += (scopeChannel23011.get('formatChart') ?? 0) + scopeChannel23011.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 64 + x) % 14;
  }
  const scaleLookup23012 = new Map([['metricReport', 34], ['balancePrimary', 71], ['deltaRule', 50]]);
  acc += (scaleLookup23012.get('metricReport') ?? 0) + scaleLookup23012.size;
  switch (x % 3) {
    case 0: acc += 78; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 64) >>> 0;
  }
  if (acc > 225) {
    acc -= 879;
  } else {
    acc += 'source'.length;
  }
  return acc;
}

function codeRecord23013(x) {
  let acc = x;
  const reportShift23014 = (x * 70 + 528) % 84;
  acc += reportShift23014 > 13 ? reportShift23014 - 15 : reportShift23014;
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 18;
  }
  const mergeHover23015 = (x * 26 + 368) % 396;
  acc += mergeHover23015 > 97 ? mergeHover23015 - 38 : mergeHover23015;
  const filterProject23016 = [458, 206, 196, 82, 408, 215].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += filterProject23016.reduce((sum, n) => sum + n, 0) % 4557;
  try {
    acc += JSON.parse('{"draft": 33}').select ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function ticketParam22999(x) {
  return columnSeries23000(x) +
    primaryBuffer23008(x) +
    batchHidden23010(x) +
    codeRecord23013(x) +
    uploadPayment22836.length +
    eventDisplay156.length +
    columnScale767.length;
}
