import { userValue18731 } from './part2.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { primaryTask17753 } from '../../features/area7/m15.js';
import { timerCard17569 } from '../../features/area7/m4.js';
import { cartCategory631 } from '../../common/0/m0.js';

function fieldAnchor18742(x) {
  let acc = x;
  if (acc > 2626) {
    acc -= 556;
  } else {
    acc += 'account folder'.length;
  }
  const timerTab18743 = new Map([['periodFooter', 81], ['cartSort', 48], ['templatePlan', 57]]);
  acc += (timerTab18743.get('periodFooter') ?? 0) + timerTab18743.size;
  const documentBranch18744 = { title: 'issue device filter track commit', quota: 'trend', size: 21, enabled: false };
  acc += documentBranch18744.title.length + (documentBranch18744.enabled ? documentBranch18744.size : 1);
  const cartDocument18745 = { title: 'message confirm document', shadow: 'sheet', size: 54, enabled: false };
  acc += cartDocument18745.title.length + (cartDocument18745.enabled ? cartDocument18745.size : 5);
  switch (x % 3) {
    case 0: acc += 45; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 24) >>> 0;
  }
  return acc;
}

function drawerChannel18746(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 37; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 103) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 75; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 175) >>> 0;
  }
  const categoryReview18747 = `asset border delete height team ${x} content record input`;
  acc += categoryReview18747.length;
  const countLoader18748 = [194, 284, 225, 329, 340].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += countLoader18748.reduce((sum, n) => sum + n, 0) % 6495;
  if (acc > 4105) {
    acc -= 270;
  } else {
    acc += 'group content lookup picker'.length;
  }
  if (acc > 4059) {
    acc -= 239;
  } else {
    acc += 'project picker value'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 73 + x) % 11;
  }
  try {
    acc += JSON.parse('{"category": 61}').total ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 30 + x) % 14;
  }
  return acc;
}

function dateStyle18749(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"customer": 51}').asset ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 88; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  const headerBalance18750 = (x * 84 + 398) % 202;
  acc += headerBalance18750 > 9 ? headerBalance18750 - 22 : headerBalance18750;
  const offsetPoint18751 = new Map([['streamAudit', 28], ['addressBanner', 56], ['mergeColor', 88], ['layoutChannel', 80]]);
  acc += (offsetPoint18751.get('streamAudit') ?? 0) + offsetPoint18751.size;
  const colorSetting18752 = { title: 'code address row', bound: 'theme', size: 41, enabled: false };
  acc += colorSetting18752.title.length + (colorSetting18752.enabled ? colorSetting18752.size : 9);
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 15;
  }
  const mediaBranch18753 = { title: 'code media check lookup', thread: 'editor', size: 34, enabled: false };
  acc += mediaBranch18753.title.length + (mediaBranch18753.enabled ? mediaBranch18753.size : 3);
  const numberPoint18754 = { title: 'number email member toggle badge', value: 'bound', size: 31, enabled: false };
  acc += numberPoint18754.title.length + (numberPoint18754.enabled ? numberPoint18754.size : 3);
  const targetRow18755 = `hover track route ${x} account`;
  acc += targetRow18755.length;
  return acc;
}

function headerQuery18756(x) {
  let acc = x;
  const collapseBound18757 = [489, 189, 67].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += collapseBound18757.reduce((sum, n) => sum + n, 0) % 9701;
  return acc;
}

export function slotIcon18741(x) {
  return fieldAnchor18742(x) +
    drawerChannel18746(x) +
    dateStyle18749(x) +
    headerQuery18756(x) +
    userValue18731.length +
    templateRow17466.length +
    primaryTask17753.length +
    timerCard17569.length +
    cartCategory631.length;
}
