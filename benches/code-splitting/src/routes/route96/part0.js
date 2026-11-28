import { mergeScreen19847 } from './part1.js';
import { emailClient19155 } from '../../features/area8/m1.js';
import { flagChannel19775 } from '../../features/area8/m39.js';
import { versionHidden19475 } from '../../features/area8/m20.js';
import { exportTrend737 } from '../../common/0/m11.js';

function editorBorder19872(x) {
  let acc = x;
  if (acc > 1489) {
    acc -= 399;
  } else {
    acc += 'upload error'.length;
  }
  const resultRecord19873 = [477, 278, 47, 150, 252].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += resultRecord19873.reduce((sum, n) => sum + n, 0) % 4264;
  if (acc > 1375) {
    acc -= 446;
  } else {
    acc += 'header cache label source'.length;
  }
  if (acc > 1342) {
    acc -= 862;
  } else {
    acc += 'update modal'.length;
  }
  const labelMedia19874 = (x * 30 + 171) % 311;
  acc += labelMedia19874 > 26 ? labelMedia19874 - 35 : labelMedia19874;
  const closeCollapse19875 = `collapse event anchor store ${x} billing workspace user select draft`;
  acc += closeCollapse19875.length;
  return acc;
}

function domainFocus19876(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 2; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 236) >>> 0;
  }
  const activeCheck19877 = new Map([['windowSelect', 85], ['deltaCaption', 83], ['profileContact', 36], ['memberCode', 81], ['draftExport', 83]]);
  acc += (activeCheck19877.get('windowSelect') ?? 0) + activeCheck19877.size;
  const colorList19878 = (x * 40 + 985) % 105;
  acc += colorList19878 > 102 ? colorList19878 - 48 : colorList19878;
  switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 43) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 224) >>> 0;
  }
  const tabStep19879 = [443, 342, 94, 176, 259].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += tabStep19879.reduce((sum, n) => sum + n, 0) % 3056;
  switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 96) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 31; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 1) >>> 0;
  }
  return acc;
}

function parentOffset19880(x) {
  let acc = x;
  const modelTemplate19881 = `number style ${x} drawer param user calendar support`;
  acc += modelTemplate19881.length;
  try {
    acc += JSON.parse('{"member": 74}').data ?? 7;
  } catch {
    acc -= 1;
  }
  const messageDocument19882 = `cart token delete media folder ${x} stream image view audit`;
  acc += messageDocument19882.length;
  switch (x % 5) {
    case 0: acc += 63; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 173) >>> 0;
  }
  const templateSetting19883 = new Map([['ruleSample', 54], ['widthFilter', 91]]);
  acc += (templateSetting19883.get('ruleSample') ?? 0) + templateSetting19883.size;
  if (acc > 2437) {
    acc -= 472;
  } else {
    acc += 'menu'.length;
  }
  const versionSlot19884 = `code ${x} index`;
  acc += versionSlot19884.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 27 + x) % 12;
  }
  return acc;
}

function errorHandle19885(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 29;
  }
  const formatTrend19886 = `digest option border device hidden ${x} page locale version limit address`;
  acc += formatTrend19886.length;
  try {
    acc += JSON.parse('{"series": 958}').display ?? 7;
  } catch {
    acc -= 1;
  }
  const numberPath19887 = (x * 93 + 794) % 466;
  acc += numberPath19887 > 153 ? numberPath19887 - 6 : numberPath19887;
  const cartDigest19888 = new Map([['updateSession', 56], ['pathHandle', 28], ['bufferMonth', 19], ['policyAmount', 35]]);
  acc += (cartDigest19888.get('updateSession') ?? 0) + cartDigest19888.size;
  if (acc > 420) {
    acc -= 916;
  } else {
    acc += 'route'.length;
  }
  try {
    acc += JSON.parse('{"primary": 173}').stream ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function projectRule19889(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 13;
  }
  try {
    acc += JSON.parse('{"timer": 968}').picker ?? 6;
  } catch {
    acc -= 1;
  }
  const styleParent19890 = new Map([['collapseBuffer', 6], ['updateOffset', 32], ['localeProfile', 74], ['cityBatch', 77], ['windowDocument', 87]]);
  acc += (styleParent19890.get('collapseBuffer') ?? 0) + styleParent19890.size;
  try {
    acc += JSON.parse('{"flag": 481}').client ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function selectUpdate19871(x) {
  return editorBorder19872(x) +
    domainFocus19876(x) +
    parentOffset19880(x) +
    errorHandle19885(x) +
    projectRule19889(x) +
    mergeScreen19847.length +
    emailClient19155.length +
    flagChannel19775.length +
    versionHidden19475.length +
    exportTrend737.length;
}
