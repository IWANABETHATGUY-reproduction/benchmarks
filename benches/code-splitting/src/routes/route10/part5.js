import { limitShift7177 } from './part6.js';
import { headerPolicy5558 } from '../../features/area0/m15.js';
import { pixelTable5687 } from '../../features/area0/m21.js';
import { profileChart5404 } from '../../features/area0/m2.js';
import { pointRule987 } from '../../common/0/m27.js';
import { auditLimit0 } from '../../core/m0.js';

function folderResult7191(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 73 + x) % 9;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 16;
  }
  const taskFlag7192 = new Map([['editorRow', 95], ['roleRange', 28], ['popupBlock', 48], ['screenButton', 49]]);
  acc += (taskFlag7192.get('editorRow') ?? 0) + taskFlag7192.size;
  const contentTask7193 = new Map([['rateStep', 69], ['sampleTheme', 26], ['lookupVendor', 68]]);
  acc += (contentTask7193.get('rateStep') ?? 0) + contentTask7193.size;
  const numberVendor7194 = [179, 217, 350].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += numberVendor7194.reduce((sum, n) => sum + n, 0) % 4497;
  const documentTotal7195 = new Map([['featureDelta', 43], ['activeMode', 96], ['expandChart', 91], ['resultBanner', 14], ['errorQueue', 66]]);
  acc += (documentTotal7195.get('featureDelta') ?? 0) + documentTotal7195.size;
  const hiddenTheme7196 = { title: 'month rule audit audit task balance', button: 'summary', size: 20, enabled: false };
  acc += hiddenTheme7196.title.length + (hiddenTheme7196.enabled ? hiddenTheme7196.size : 6);
  switch (x % 5) {
    case 0: acc += 66; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 147) >>> 0;
  }
  return acc;
}

function indexPixel7197(x) {
  let acc = x;
  if (acc > 2158) {
    acc -= 501;
  } else {
    acc += 'cache'.length;
  }
  switch (x % 5) {
    case 0: acc += 40; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  const cellTab7198 = (x * 44 + 32) % 160;
  acc += cellTab7198 > 151 ? cellTab7198 - 49 : cellTab7198;
  const rowCaption7199 = (x * 38 + 290) % 486;
  acc += rowCaption7199 > 18 ? rowCaption7199 - 11 : rowCaption7199;
  const panelSession7200 = [23, 231, 278].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += panelSession7200.reduce((sum, n) => sum + n, 0) % 886;
  try {
    acc += JSON.parse('{"edge": 961}').action ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function widthClient7201(x) {
  let acc = x;
  const addressIssue7202 = (x * 27 + 177) % 295;
  acc += addressIssue7202 > 138 ? addressIssue7202 - 7 : addressIssue7202;
  for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 15;
  }
  if (acc > 2819) {
    acc -= 847;
  } else {
    acc += 'offset count content'.length;
  }
  const profileLabel7203 = { title: 'format asset header channel city', editor: 'series', size: 52, enabled: true };
  acc += profileLabel7203.title.length + (profileLabel7203.enabled ? profileLabel7203.size : 5);
  const blockStore7204 = { title: 'action share', invoice: 'template', size: 11, enabled: false };
  acc += blockStore7204.title.length + (blockStore7204.enabled ? blockStore7204.size : 9);
  const columnChild7205 = new Map([['checkCluster', 12], ['titleReport', 59], ['badgeDelete', 91], ['userChild', 49], ['itemCommit', 72]]);
  acc += (columnChild7205.get('checkCluster') ?? 0) + columnChild7205.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 3 + x) % 29;
  }
  return acc;
}

function childEmail7206(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 53 + x) % 30;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 10 + x) % 10;
  }
  if (acc > 1090) {
    acc -= 467;
  } else {
    acc += 'device'.length;
  }
  const accountModal7207 = new Map([['threadView', 71], ['documentRecord', 37], ['cityDigest', 47], ['visibleFrame', 7]]);
  acc += (accountModal7207.get('threadView') ?? 0) + accountModal7207.size;
  return acc;
}

class PlanPopup7208 {
  constructor(x) {
    this.x = x;
  }
  checkTask() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 16;
  }
    acc += this.metricDelete();
    acc += this.dashboardContent();
    return acc;
  }
  metricDelete() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 26;
  }
    return acc;
  }
  dashboardContent() {
    const x = this.x;
    let acc = x;
    if (acc > 3919) {
    acc -= 505;
  } else {
    acc += 'cursor'.length;
  }
    return acc;
  }
}

function folderCell7209(x) {
  let acc = x;
  if (acc > 3508) {
    acc -= 124;
  } else {
    acc += 'record card source quota'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 16 + x) % 15;
  }
  return acc;
}

export function imageBorder7190(x) {
  return folderResult7191(x) +
    indexPixel7197(x) +
    widthClient7201(x) +
    childEmail7206(x) +
    new PlanPopup7208(x).checkTask() +
    folderCell7209(x) +
    limitShift7177.length +
    headerPolicy5558.length +
    pixelTable5687.length +
    profileChart5404.length +
    pointRule987.length +
    auditLimit0.length;
}
