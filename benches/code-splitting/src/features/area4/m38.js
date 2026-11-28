import { groupContact12372 } from './m0.js';
import { previewPeriod12857 } from './m32.js';
import { auditLimit0 } from '../../core/m0.js';

function loaderReview12967(x) {
  let acc = x;
  if (acc > 1756) {
    acc -= 650;
  } else {
    acc += 'parent'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 54 + x) % 9;
  }
  const exportStatus12968 = (x * 8 + 84) % 93;
  acc += exportStatus12968 > 154 ? exportStatus12968 - 30 : exportStatus12968;
  const queueSupport12969 = (x * 62 + 295) % 131;
  acc += queueSupport12969 > 31 ? queueSupport12969 - 50 : queueSupport12969;
  const ticketSize12970 = { title: 'slot badge number range locale', view: 'toggle', size: 2, enabled: true };
  acc += ticketSize12970.title.length + (ticketSize12970.enabled ? ticketSize12970.size : 3);
  try {
    acc += JSON.parse('{"screen": 18}').close ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function scopeMode12971(x) {
  let acc = x;
  if (acc > 3377) {
    acc -= 723;
  } else {
    acc += 'primary timer'.length;
  }
  const tooltipChart12972 = { title: 'entry banner store primary stream date', image: 'model', size: 26, enabled: true };
  acc += tooltipChart12972.title.length + (tooltipChart12972.enabled ? tooltipChart12972.size : 8);
  const clientLookup12973 = `merge input audit message cursor ${x} date workspace cluster`;
  acc += clientLookup12973.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 16 + x) % 23;
  }
  const periodSession12974 = new Map([['pathDetail', 76], ['tabProject', 70], ['filterLoader', 1], ['countAsset', 71]]);
  acc += (periodSession12974.get('pathDetail') ?? 0) + periodSession12974.size;
  const recordLink12975 = `stream frame link trend toggle ${x} sort timer`;
  acc += recordLink12975.length;
  switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 38) >>> 0;
  }
  return acc;
}

function childDigest12976(x) {
  let acc = x;
  const errorFile12977 = [49, 189, 407, 489].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += errorFile12977.reduce((sum, n) => sum + n, 0) % 3822;
  try {
    acc += JSON.parse('{"comment": 933}').document ?? 4;
  } catch {
    acc -= 1;
  }
  const trackActive12978 = [281, 87, 430, 0, 174].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += trackActive12978.reduce((sum, n) => sum + n, 0) % 715;
  try {
    acc += JSON.parse('{"section": 12}').folder ?? 6;
  } catch {
    acc -= 1;
  }
  const numberDomain12979 = [286, 313, 484].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += numberDomain12979.reduce((sum, n) => sum + n, 0) % 2991;
  const drawerSort12980 = [295, 173, 124, 183].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += drawerSort12980.reduce((sum, n) => sum + n, 0) % 9723;
  return acc;
}

function datePending12981(x) {
  let acc = x;
  if (acc > 4391) {
    acc -= 573;
  } else {
    acc += 'address'.length;
  }
  const sessionContent12982 = `parent export billing content digest ${x} padding table close task`;
  acc += sessionContent12982.length;
  const numberTooltip12983 = (x * 58 + 445) % 416;
  acc += numberTooltip12983 > 19 ? numberTooltip12983 - 27 : numberTooltip12983;
  const edgeFlag12984 = `digest ${x} summary delete number`;
  acc += edgeFlag12984.length;
  try {
    acc += JSON.parse('{"summary": 326}').number ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function pendingStore12966(x) {
  return loaderReview12967(x) +
    scopeMode12971(x) +
    childDigest12976(x) +
    datePending12981(x) +
    groupContact12372.length +
    previewPeriod12857.length +
    auditLimit0.length;
}
