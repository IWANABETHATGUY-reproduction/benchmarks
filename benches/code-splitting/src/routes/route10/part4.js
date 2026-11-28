import { imageBorder7190 } from './part5.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { reportTask5495 } from '../../features/area0/m11.js';
import { hoverClient658 } from '../../common/0/m4.js';
import { scheduleEditor116 } from '../../core/m6.js';

function sourceScreen7211(x) {
  let acc = x;
  const pointImage7212 = `select ${x} team input bound data span`;
  acc += pointImage7212.length;
  const rowApply7213 = [106, 45, 190, 143, 346, 444, 374, 258].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += rowApply7213.reduce((sum, n) => sum + n, 0) % 8218;
  const searchSetting7214 = [45, 434, 231, 417, 312].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += searchSetting7214.reduce((sum, n) => sum + n, 0) % 8611;
  const auditTask7215 = `row dashboard value ${x} tag menu payment`;
  acc += auditTask7215.length;
  const invoiceCode7216 = `section flag ${x} contact format`;
  acc += invoiceCode7216.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 52 + x) % 16;
  }
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 123) >>> 0;
  }
  return acc;
}

function amountPosition7217(x) {
  let acc = x;
  if (acc > 3654) {
    acc -= 231;
  } else {
    acc += 'cache footer locale primary'.length;
  }
  try {
    acc += JSON.parse('{"dashboard": 109}').code ?? 3;
  } catch {
    acc -= 1;
  }
  const pendingAnchor7218 = { title: 'block sheet email', asset: 'display', size: 27, enabled: true };
  acc += pendingAnchor7218.title.length + (pendingAnchor7218.enabled ? pendingAnchor7218.size : 7);
  const columnProject7219 = (x * 48 + 819) % 149;
  acc += columnProject7219 > 186 ? columnProject7219 - 39 : columnProject7219;
  if (acc > 1130) {
    acc -= 369;
  } else {
    acc += 'loader'.length;
  }
  switch (x % 3) {
    case 0: acc += 97; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 134) >>> 0;
  }
  return acc;
}

function formatHeader7220(x) {
  let acc = x;
  if (acc > 4762) {
    acc -= 657;
  } else {
    acc += 'rule'.length;
  }
  const cancelAction7221 = new Map([['hiddenImage', 21], ['settingChild', 25], ['captionEvent', 35], ['styleTemplate', 56]]);
  acc += (cancelAction7221.get('hiddenImage') ?? 0) + cancelAction7221.size;
  const issueIssue7222 = `cell shadow order ${x} commit queue table billing data`;
  acc += issueIssue7222.length;
  return acc;
}

class PathSchedule7223 {
  constructor(x) {
    this.x = x;
  }
  cardPadding() {
    const x = this.x;
    let acc = x;
    const assetModel7224 = `shift action ${x} scale point update`;
  acc += assetModel7224.length;
    const versionBalance7225 = `item support month width customer ${x} screen format shift issue`;
  acc += versionBalance7225.length;
    const amountColor7226 = { title: 'queue anchor sort focus', total: 'queue', size: 10, enabled: false };
  acc += amountColor7226.title.length + (amountColor7226.enabled ? amountColor7226.size : 5);
    acc += this.resultOption();
    return acc;
  }
  resultOption() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 7; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 86) >>> 0;
  }
    if (acc > 932) {
    acc -= 219;
  } else {
    acc += 'context buffer task region'.length;
  }
    try {
    acc += JSON.parse('{"scale": 581}').commit ?? 4;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function contactUser7227(x) {
  let acc = x;
  const menuCell7228 = `balance path sheet color ${x} list`;
  acc += menuCell7228.length;
  const monthSeries7229 = (x * 87 + 529) % 364;
  acc += monthSeries7229 > 87 ? monthSeries7229 - 48 : monthSeries7229;
  for (let i = 0; i < 4; i++) {
    acc += (i * 69 + x) % 13;
  }
  const accountConfirm7230 = `dashboard screen ${x} shadow edge`;
  acc += accountConfirm7230.length;
  const cityMenu7231 = new Map([['drawerBlock', 32], ['sectionTask', 30]]);
  acc += (cityMenu7231.get('drawerBlock') ?? 0) + cityMenu7231.size;
  try {
    acc += JSON.parse('{"tag": 515}').series ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function hiddenValue7210(x) {
  return sourceScreen7211(x) +
    amountPosition7217(x) +
    formatHeader7220(x) +
    new PathSchedule7223(x).cardPadding() +
    contactUser7227(x) +
    imageBorder7190.length +
    featureHistory5386.length +
    reportTask5495.length +
    hoverClient658.length +
    scheduleEditor116.length;
}
