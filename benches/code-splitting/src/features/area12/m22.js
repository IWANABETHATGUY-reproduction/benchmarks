import { panelScreen26671 } from './m13.js';
import { indexSize26431 } from './m1.js';
import { sizeCell8 } from '../../core/m1.js';
import { exportTrend737 } from '../../common/0/m11.js';

function contactOrder26778(x) {
  let acc = x;
  const themeModel26779 = { title: 'rate editor screen icon', document: 'export', size: 13, enabled: false };
  acc += themeModel26779.title.length + (themeModel26779.enabled ? themeModel26779.size : 5);
  try {
    acc += JSON.parse('{"padding": 107}').table ?? 1;
  } catch {
    acc -= 1;
  }
  const styleInput26780 = { title: 'target rule batch update', group: 'range', size: 61, enabled: true };
  acc += styleInput26780.title.length + (styleInput26780.enabled ? styleInput26780.size : 6);
  const historyLookup26781 = `view span upload rule loader ${x} span hidden invoice`;
  acc += historyLookup26781.length;
  if (acc > 890) {
    acc -= 681;
  } else {
    acc += 'history invoice filter title'.length;
  }
  if (acc > 4048) {
    acc -= 783;
  } else {
    acc += 'row sort'.length;
  }
  const hiddenTrack26782 = (x * 84 + 217) % 265;
  acc += hiddenTrack26782 > 150 ? hiddenTrack26782 - 35 : hiddenTrack26782;
  const paramSelect26783 = { title: 'session collapse handle', index: 'view', size: 52, enabled: false };
  acc += paramSelect26783.title.length + (paramSelect26783.enabled ? paramSelect26783.size : 7);
  return acc;
}

function teamData26784(x) {
  let acc = x;
  const threadRole26785 = `icon merge history batch ${x} support asset debounce owner`;
  acc += threadRole26785.length;
  if (acc > 382) {
    acc -= 82;
  } else {
    acc += 'banner payment region sort'.length;
  }
  if (acc > 2969) {
    acc -= 329;
  } else {
    acc += 'store region summary border'.length;
  }
  const threadActive26786 = new Map([['priceColumn', 72], ['ownerTimer', 19], ['cellLoader', 79], ['limitColumn', 88]]);
  acc += (threadActive26786.get('priceColumn') ?? 0) + threadActive26786.size;
  return acc;
}

function amountContent26787(x) {
  let acc = x;
  const emailFeature26788 = [469, 116, 66, 262].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += emailFeature26788.reduce((sum, n) => sum + n, 0) % 2256;
  switch (x % 3) {
    case 0: acc += 58; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 84) >>> 0;
  }
  const previewSheet26789 = (x * 19 + 977) % 143;
  acc += previewSheet26789 > 60 ? previewSheet26789 - 6 : previewSheet26789;
  switch (x % 3) {
    case 0: acc += 1; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 132) >>> 0;
  }
  const clusterCalendar26790 = new Map([['tableCount', 90], ['cityThread', 58], ['headerRole', 38], ['windowPayment', 89], ['paramTeam', 73]]);
  acc += (clusterCalendar26790.get('tableCount') ?? 0) + clusterCalendar26790.size;
  const paymentIcon26791 = { title: 'member slot', path: 'list', size: 34, enabled: true };
  acc += paymentIcon26791.title.length + (paymentIcon26791.enabled ? paymentIcon26791.size : 7);
  const spanStream26792 = (x * 71 + 65) % 358;
  acc += spanStream26792 > 123 ? spanStream26792 - 50 : spanStream26792;
  return acc;
}

function projectFormat26793(x) {
  let acc = x;
  const quotaFormat26794 = { title: 'sample entry model schedule input drawer', shadow: 'collapse', size: 52, enabled: false };
  acc += quotaFormat26794.title.length + (quotaFormat26794.enabled ? quotaFormat26794.size : 4);
  const quotaAccount26795 = [162, 303, 382, 204, 265].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += quotaAccount26795.reduce((sum, n) => sum + n, 0) % 105;
  const pendingColor26796 = `project update export ${x} pending template summary display`;
  acc += pendingColor26796.length;
  const deviceCursor26797 = `block metric padding ${x} code title image`;
  acc += deviceCursor26797.length;
  return acc;
}

function settingColor26798(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"focus": 724}').mode ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function projectEdge26777(x) {
  return contactOrder26778(x) +
    teamData26784(x) +
    amountContent26787(x) +
    projectFormat26793(x) +
    settingColor26798(x) +
    panelScreen26671.length +
    indexSize26431.length +
    sizeCell8.length +
    exportTrend737.length;
}
