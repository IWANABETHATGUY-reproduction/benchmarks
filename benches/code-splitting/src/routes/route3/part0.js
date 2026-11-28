import { channelBlock6373 } from './part1.js';
import { badgeMerge5490 } from '../../features/area0/m10.js';
import { pixelTable5687 } from '../../features/area0/m21.js';
import { cartCategory631 } from '../../common/0/m0.js';

function dateFooter6394(x) {
  let acc = x;
  const profileRange6395 = { title: 'theme focus handle client config', zone: 'audit', size: 7, enabled: false };
  acc += profileRange6395.title.length + (profileRange6395.enabled ? profileRange6395.size : 6);
  const tagPopup6396 = { title: 'footer tab data', row: 'badge', size: 52, enabled: false };
  acc += tagPopup6396.title.length + (tagPopup6396.enabled ? tagPopup6396.size : 1);
  const amountParam6397 = [350, 426, 418, 28, 427].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += amountParam6397.reduce((sum, n) => sum + n, 0) % 4905;
  const seriesIssue6398 = `dialog footer merge position balance ${x} header pixel`;
  acc += seriesIssue6398.length;
  switch (x % 5) {
    case 0: acc += 62; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 182) >>> 0;
  }
  return acc;
}

function modeShadow6399(x) {
  let acc = x;
  const actionMenu6400 = `config category ${x} update position close`;
  acc += actionMenu6400.length;
  const iconPage6401 = `result ${x} lookup`;
  acc += iconPage6401.length;
  const mediaTooltip6402 = { title: 'edge buffer balance format email height', version: 'confirm', size: 49, enabled: false };
  acc += mediaTooltip6402.title.length + (mediaTooltip6402.enabled ? mediaTooltip6402.size : 2);
  const fieldScreen6403 = [480, 168, 149, 449, 128, 468, 56, 30].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += fieldScreen6403.reduce((sum, n) => sum + n, 0) % 8935;
  try {
    acc += JSON.parse('{"store": 313}').slot ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"invoice": 945}').section ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 4 + x) % 27;
  }
  const commitContext6404 = [58, 449, 381].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += commitContext6404.reduce((sum, n) => sum + n, 0) % 7306;
  try {
    acc += JSON.parse('{"setting": 186}').content ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function draftDate6405(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"edge": 534}').drawer ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"panel": 548}').client ?? 6;
  } catch {
    acc -= 1;
  }
  const digestTheme6406 = new Map([['branchReport', 17], ['balanceVendor', 1], ['optionThread', 41]]);
  acc += (digestTheme6406.get('branchReport') ?? 0) + digestTheme6406.size;
  const localeRecord6407 = { title: 'code height', queue: 'color', size: 8, enabled: true };
  acc += localeRecord6407.title.length + (localeRecord6407.enabled ? localeRecord6407.size : 6);
  const closeThread6408 = new Map([['configEdge', 62], ['sortChannel', 46]]);
  acc += (closeThread6408.get('configEdge') ?? 0) + closeThread6408.size;
  switch (x % 5) {
    case 0: acc += 20; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  const historyWidth6409 = `theme series column config height ${x} height offset apply batch offset`;
  acc += historyWidth6409.length;
  return acc;
}

function countMargin6410(x) {
  let acc = x;
  const cardStore6411 = `theme header result frame date ${x} focus delta token`;
  acc += cardStore6411.length;
  const sourceConfirm6412 = [378, 167, 29].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += sourceConfirm6412.reduce((sum, n) => sum + n, 0) % 5106;
  const reviewOwner6413 = { title: 'owner workspace config', template: 'stream', size: 12, enabled: true };
  acc += reviewOwner6413.title.length + (reviewOwner6413.enabled ? reviewOwner6413.size : 8);
  switch (x % 3) {
    case 0: acc += 55; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 193) >>> 0;
  }
  return acc;
}

function imageStyle6414(x) {
  let acc = x;
  if (acc > 4852) {
    acc -= 72;
  } else {
    acc += 'preview mode folder'.length;
  }
  return acc;
}

export function memberDigest6393(x) {
  return dateFooter6394(x) +
    modeShadow6399(x) +
    draftDate6405(x) +
    countMargin6410(x) +
    imageStyle6414(x) +
    channelBlock6373.length +
    badgeMerge5490.length +
    pixelTable5687.length +
    cartCategory631.length;
}
