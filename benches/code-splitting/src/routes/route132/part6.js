import { detailField25206 } from './part7.js';
import { shareBranch25195 } from '../../features/area11/m38.js';
import { detailCommit24644 } from '../../features/area11/m2.js';
import { noticeScope24651 } from '../../features/area11/m3.js';
import { eventDisplay156 } from '../../core/m10.js';

function loaderMargin25211(x) {
  let acc = x;
  const hoverIcon25212 = new Map([['positionStep', 33], ['streamQuery', 8]]);
  acc += (hoverIcon25212.get('positionStep') ?? 0) + hoverIcon25212.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 21;
  }
  const blockPrice25213 = (x * 19 + 583) % 193;
  acc += blockPrice25213 > 138 ? blockPrice25213 - 17 : blockPrice25213;
  const messageStore25214 = (x * 51 + 162) % 435;
  acc += messageStore25214 > 161 ? messageStore25214 - 25 : messageStore25214;
  const requestColor25215 = (x * 53 + 411) % 383;
  acc += requestColor25215 > 9 ? requestColor25215 - 21 : requestColor25215;
  const emailInput25216 = `cluster comment branch drawer ${x} digest query offset`;
  acc += emailInput25216.length;
  if (acc > 3094) {
    acc -= 366;
  } else {
    acc += 'close collapse'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 10;
  }
  return acc;
}

class DomainRow25217 {
  constructor(x) {
    this.x = x;
  }
  queueTooltip() {
    const x = this.x;
    let acc = x;
    const tooltipCluster25218 = [347, 282, 202, 413, 287].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += tooltipCluster25218.reduce((sum, n) => sum + n, 0) % 3192;
    const paramDebounce25219 = `cell filter block feature ${x} step upload asset section popup`;
  acc += paramDebounce25219.length;
    for (let i = 0; i < 3; i++) {
    acc += (i * 62 + x) % 9;
  }
    const rowAudit25220 = new Map([['digestUpdate', 35], ['focusExport', 83], ['folderSchedule', 50]]);
  acc += (rowAudit25220.get('digestUpdate') ?? 0) + rowAudit25220.size;
    const scaleCollapse25221 = new Map([['colorButton', 31], ['tableReview', 63], ['pathEditor', 6], ['editorWorkspace', 36]]);
  acc += (scaleCollapse25221.get('colorButton') ?? 0) + scaleCollapse25221.size;
    return acc;
  }
}

class CursorFocus25222 {
  constructor(x) {
    this.x = x;
  }
  sheetParam() {
    const x = this.x;
    let acc = x;
    if (acc > 4032) {
    acc -= 689;
  } else {
    acc += 'param store field'.length;
  }
    const categoryMedia25223 = { title: 'target role toggle', share: 'banner', size: 24, enabled: true };
  acc += categoryMedia25223.title.length + (categoryMedia25223.enabled ? categoryMedia25223.size : 9);
    try {
    acc += JSON.parse('{"handle": 375}').color ?? 7;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"support": 810}').status ?? 5;
  } catch {
    acc -= 1;
  }
    const commentStore25224 = new Map([['layoutPlan', 35], ['teamProject', 9]]);
  acc += (commentStore25224.get('layoutPlan') ?? 0) + commentStore25224.size;
    const commentTrack25225 = [245, 160, 163, 18, 480, 312, 281, 251].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += commentTrack25225.reduce((sum, n) => sum + n, 0) % 3437;
    if (acc > 2776) {
    acc -= 627;
  } else {
    acc += 'select ticket'.length;
  }
    const paddingMedia25226 = (x * 23 + 443) % 289;
  acc += paddingMedia25226 > 155 ? paddingMedia25226 - 26 : paddingMedia25226;
    return acc;
  }
}

class AddressDevice25227 {
  constructor(x) {
    this.x = x;
  }
  cellDelete() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 64 + x) % 9;
  }
    return acc;
  }
}

export function offsetIndex25210(x) {
  return loaderMargin25211(x) +
    new DomainRow25217(x).queueTooltip() +
    new CursorFocus25222(x).sheetParam() +
    new AddressDevice25227(x).cellDelete() +
    detailField25206.length +
    shareBranch25195.length +
    detailCommit24644.length +
    noticeScope24651.length +
    eventDisplay156.length;
}
