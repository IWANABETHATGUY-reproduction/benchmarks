import { dateData11744 } from './part1.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { drawerAction10672 } from '../../features/area3/m5.js';

function threadBorder11749(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 16;
  }
  try {
    acc += JSON.parse('{"modal": 88}').preview ?? 7;
  } catch {
    acc -= 1;
  }
  const tooltipEdge11750 = new Map([['batchFlag', 11], ['bannerChild', 19], ['hiddenPadding', 9]]);
  acc += (tooltipEdge11750.get('batchFlag') ?? 0) + tooltipEdge11750.size;
  return acc;
}

function routeRecord11751(x) {
  let acc = x;
  const clientScreen11752 = (x * 22 + 395) % 329;
  acc += clientScreen11752 > 150 ? clientScreen11752 - 47 : clientScreen11752;
  const teamField11753 = new Map([['dashboardRule', 50], ['totalTooltip', 13], ['seriesLayout', 35], ['inputDrawer', 35], ['summaryHandle', 5]]);
  acc += (teamField11753.get('dashboardRule') ?? 0) + teamField11753.size;
  const colorSearch11754 = [75, 155, 397].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += colorSearch11754.reduce((sum, n) => sum + n, 0) % 9066;
  const linkSelect11755 = `entry link span handle update ${x} active primary button`;
  acc += linkSelect11755.length;
  return acc;
}

function auditPosition11756(x) {
  let acc = x;
  const sheetCustomer11757 = new Map([['tooltipRole', 46], ['detailDomain', 19], ['linkShift', 92], ['activeLabel', 25], ['dialogParent', 24]]);
  acc += (sheetCustomer11757.get('tooltipRole') ?? 0) + sheetCustomer11757.size;
  try {
    acc += JSON.parse('{"value": 19}').apply ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 43; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  try {
    acc += JSON.parse('{"client": 489}').merge ?? 2;
  } catch {
    acc -= 1;
  }
  const positionMember11758 = new Map([['queueDrawer', 22], ['edgeTab', 85], ['flagMessage', 89], ['billingList', 37]]);
  acc += (positionMember11758.get('queueDrawer') ?? 0) + positionMember11758.size;
  try {
    acc += JSON.parse('{"track": 195}').color ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 24; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 215) >>> 0;
  }
  return acc;
}

function frameChannel11759(x) {
  let acc = x;
  if (acc > 2634) {
    acc -= 724;
  } else {
    acc += 'hidden digest icon border'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 74 + x) % 10;
  }
  if (acc > 3038) {
    acc -= 408;
  } else {
    acc += 'shift'.length;
  }
  if (acc > 1647) {
    acc -= 589;
  } else {
    acc += 'stream'.length;
  }
  return acc;
}

function teamMetric11760(x) {
  let acc = x;
  if (acc > 3534) {
    acc -= 816;
  } else {
    acc += 'dialog feature dashboard review'.length;
  }
  switch (x % 5) {
    case 0: acc += 21; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 28) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 29;
  }
  return acc;
}

export function scaleFocus11748(x) {
  return threadBorder11749(x) +
    routeRecord11751(x) +
    auditPosition11756(x) +
    frameChannel11759(x) +
    teamMetric11760(x) +
    dateData11744.length +
    sessionVersion10581.length +
    drawerAction10672.length;
}
