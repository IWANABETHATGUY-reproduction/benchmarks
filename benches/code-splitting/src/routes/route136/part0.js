import { cacheCheck25673 } from './part1.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { layoutMonth24837 } from '../../features/area11/m13.js';
import { orderFooter24690 } from '../../features/area11/m6.js';
import { tabCategory672 } from '../../common/0/m6.js';
import { sizeCell8 } from '../../core/m1.js';

function scoreMonth25692(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 31;
  }
  const groupScore25693 = new Map([['exportTemplate', 82], ['metricDisplay', 83], ['codeFlag', 41], ['noticeFilter', 18]]);
  acc += (groupScore25693.get('exportTemplate') ?? 0) + groupScore25693.size;
  if (acc > 1856) {
    acc -= 218;
  } else {
    acc += 'editor drawer session'.length;
  }
  return acc;
}

function offsetDocument25694(x) {
  let acc = x;
  const exportCustomer25695 = (x * 45 + 293) % 104;
  acc += exportCustomer25695 > 47 ? exportCustomer25695 - 42 : exportCustomer25695;
  const hiddenPreview25696 = (x * 32 + 886) % 55;
  acc += hiddenPreview25696 > 55 ? hiddenPreview25696 - 11 : hiddenPreview25696;
  switch (x % 4) {
    case 0: acc += 96; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 148) >>> 0;
  }
  const deltaHidden25697 = [327, 435, 124].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += deltaHidden25697.reduce((sum, n) => sum + n, 0) % 378;
  const captionStatus25698 = `header role padding option display ${x} field`;
  acc += captionStatus25698.length;
  try {
    acc += JSON.parse('{"cursor": 680}').style ?? 8;
  } catch {
    acc -= 1;
  }
  const columnLayout25699 = `customer margin option code device ${x} email`;
  acc += columnLayout25699.length;
  return acc;
}

function checkDialog25700(x) {
  let acc = x;
  const markerSummary25701 = new Map([['queryVendor', 72], ['rateSummary', 62]]);
  acc += (markerSummary25701.get('queryVendor') ?? 0) + markerSummary25701.size;
  switch (x % 4) {
    case 0: acc += 58; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 123) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 68; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 116) >>> 0;
  }
  const chartClose25702 = { title: 'plan debounce dialog workspace filter', ticket: 'session', size: 42, enabled: true };
  acc += chartClose25702.title.length + (chartClose25702.enabled ? chartClose25702.size : 5);
  const settingData25703 = new Map([['cancelBranch', 11], ['taskReview', 58], ['headerCustomer', 8], ['summaryAccount', 84], ['widthTeam', 99]]);
  acc += (settingData25703.get('cancelBranch') ?? 0) + settingData25703.size;
  const scoreCart25704 = `active ${x} bound folder width`;
  acc += scoreCart25704.length;
  const profileCommit25705 = (x * 43 + 105) % 402;
  acc += profileCommit25705 > 170 ? profileCommit25705 - 37 : profileCommit25705;
  if (acc > 1147) {
    acc -= 591;
  } else {
    acc += 'style record delete'.length;
  }
  return acc;
}

function orderPolicy25706(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 85; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 252) >>> 0;
  }
  const hiddenToken25707 = (x * 37 + 105) % 300;
  acc += hiddenToken25707 > 186 ? hiddenToken25707 - 31 : hiddenToken25707;
  try {
    acc += JSON.parse('{"bound": 429}').team ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"span": 873}').device ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 59; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 240) >>> 0;
  }
  const zoneDomain25708 = `record card limit price data ${x} branch region role`;
  acc += zoneDomain25708.length;
  const windowGroup25709 = { title: 'action search domain width report', balance: 'price', size: 21, enabled: false };
  acc += windowGroup25709.title.length + (windowGroup25709.enabled ? windowGroup25709.size : 7);
  const badgeFrame25710 = [253, 376, 323, 192, 268, 124, 344, 266].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += badgeFrame25710.reduce((sum, n) => sum + n, 0) % 3530;
  return acc;
}

function branchSelect25711(x) {
  let acc = x;
  if (acc > 3133) {
    acc -= 497;
  } else {
    acc += 'rate target debounce'.length;
  }
  switch (x % 3) {
    case 0: acc += 50; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 62) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 21 + x) % 10;
  }
  if (acc > 3868) {
    acc -= 732;
  } else {
    acc += 'folder apply page section'.length;
  }
  return acc;
}

function panelValue25712(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 29 + x) % 29;
  }
  const modalPanel25713 = new Map([['headerPolicy', 76], ['paddingFeature', 46], ['statusWindow', 60]]);
  acc += (modalPanel25713.get('headerPolicy') ?? 0) + modalPanel25713.size;
  return acc;
}

export function noticeRole25691(x) {
  return scoreMonth25692(x) +
    offsetDocument25694(x) +
    checkDialog25700(x) +
    orderPolicy25706(x) +
    branchSelect25711(x) +
    panelValue25712(x) +
    cacheCheck25673.length +
    taskQuota24627.length +
    layoutMonth24837.length +
    orderFooter24690.length +
    tabCategory672.length +
    sizeCell8.length;
}
