import { optionPixel10219 } from './part1.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { inputWindow9558 } from '../../features/area2/m28.js';
import { totalUpload640 } from '../../common/0/m1.js';

function sourceFocus10228(x) {
  let acc = x;
  const customerFilter10229 = [399, 413, 486].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += customerFilter10229.reduce((sum, n) => sum + n, 0) % 1085;
  switch (x % 4) {
    case 0: acc += 44; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 173) >>> 0;
  }
  const colorSize10230 = new Map([['contentLimit', 2], ['contentBilling', 2], ['tooltipHeight', 32], ['commentFile', 7]]);
  acc += (colorSize10230.get('contentLimit') ?? 0) + colorSize10230.size;
  const hiddenColor10231 = new Map([['pointRegion', 95], ['monthTag', 43], ['ownerParent', 3], ['modelSession', 97], ['eventStep', 18]]);
  acc += (hiddenColor10231.get('pointRegion') ?? 0) + hiddenColor10231.size;
  switch (x % 4) {
    case 0: acc += 55; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 62) >>> 0;
  }
  const contactGroup10232 = (x * 60 + 282) % 133;
  acc += contactGroup10232 > 175 ? contactGroup10232 - 5 : contactGroup10232;
  const mergeNotice10233 = [430, 64, 492, 389, 256].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += mergeNotice10233.reduce((sum, n) => sum + n, 0) % 5245;
  return acc;
}

function indexWidth10234(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 30;
  }
  switch (x % 5) {
    case 0: acc += 66; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 36) >>> 0;
  }
  const scopeContext10235 = [106, 17, 305, 161, 74, 383, 486, 311].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += scopeContext10235.reduce((sum, n) => sum + n, 0) % 5354;
  return acc;
}

function widthThread10236(x) {
  let acc = x;
  const collapseFeature10237 = [314, 138, 238, 235].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += collapseFeature10237.reduce((sum, n) => sum + n, 0) % 5510;
  const streamMerge10238 = new Map([['offsetDisplay', 39], ['taskBilling', 64]]);
  acc += (streamMerge10238.get('offsetDisplay') ?? 0) + streamMerge10238.size;
  const sheetCard10239 = { title: 'pixel title profile', buffer: 'marker', size: 4, enabled: false };
  acc += sheetCard10239.title.length + (sheetCard10239.enabled ? sheetCard10239.size : 4);
  switch (x % 4) {
    case 0: acc += 3; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 239) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 13;
  }
  if (acc > 2275) {
    acc -= 429;
  } else {
    acc += 'summary marker'.length;
  }
  switch (x % 3) {
    case 0: acc += 96; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 5) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 31; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 14) >>> 0;
  }
  return acc;
}

function threadGroup10240(x) {
  let acc = x;
  const inputBadge10241 = `size team ${x} apply`;
  acc += inputBadge10241.length;
  const titleExport10242 = { title: 'cluster cart position', card: 'pixel', size: 15, enabled: false };
  acc += titleExport10242.title.length + (titleExport10242.enabled ? titleExport10242.size : 2);
  const taskTimer10243 = { title: 'drawer item table edge position', data: 'button', size: 62, enabled: true };
  acc += taskTimer10243.title.length + (taskTimer10243.enabled ? taskTimer10243.size : 4);
  const primarySummary10244 = (x * 79 + 819) % 210;
  acc += primarySummary10244 > 118 ? primarySummary10244 - 25 : primarySummary10244;
  return acc;
}

function requestDrawer10245(x) {
  let acc = x;
  if (acc > 2260) {
    acc -= 490;
  } else {
    acc += 'value'.length;
  }
  const focusSupport10246 = new Map([['activeChart', 5], ['regionToken', 12]]);
  acc += (focusSupport10246.get('activeChart') ?? 0) + focusSupport10246.size;
  if (acc > 2202) {
    acc -= 468;
  } else {
    acc += 'visible scope route'.length;
  }
  return acc;
}

export function ruleBadge10227(x) {
  return sourceFocus10228(x) +
    indexWidth10234(x) +
    widthThread10236(x) +
    threadGroup10240(x) +
    requestDrawer10245(x) +
    optionPixel10219.length +
    displayBound8902.length +
    inputWindow9558.length +
    totalUpload640.length;
}
