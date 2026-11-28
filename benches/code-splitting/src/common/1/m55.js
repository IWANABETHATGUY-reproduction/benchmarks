import { confirmSlot53 } from '../../core/m3.js';
import { focusTrack388 } from '../../core/m22.js';
import { scopeReview678 } from '../0/m7.js';

function parentTitle1350(x) {
  let acc = x;
  const menuSeries1351 = new Map([['noticePanel', 56], ['tokenFlag', 31], ['editorFile', 68]]);
  acc += (menuSeries1351.get('noticePanel') ?? 0) + menuSeries1351.size;
  switch (x % 5) {
    case 0: acc += 30; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 141) >>> 0;
  }
  const groupAsset1352 = { title: 'metric cursor', drawer: 'session', size: 60, enabled: true };
  acc += groupAsset1352.title.length + (groupAsset1352.enabled ? groupAsset1352.size : 3);
  const panelField1353 = [269, 453, 229, 298, 282].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += panelField1353.reduce((sum, n) => sum + n, 0) % 9363;
  switch (x % 3) {
    case 0: acc += 51; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 9) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 95; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 85) >>> 0;
  }
  return acc;
}

class TotalConfig1354 {
  constructor(x) {
    this.x = x;
  }
  progressLink() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 118) >>> 0;
  }
    acc += this.templateStatus();
    acc += this.documentPreview();
    return acc;
  }
  templateStatus() {
    const x = this.x;
    let acc = x;
    const debounceSummary1355 = (x * 26 + 13) % 471;
  acc += debounceSummary1355 > 18 ? debounceSummary1355 - 50 : debounceSummary1355;
    return acc;
  }
  documentPreview() {
    const x = this.x;
    let acc = x;
    const deltaFooter1356 = (x * 79 + 796) % 476;
  acc += deltaFooter1356 > 26 ? deltaFooter1356 - 33 : deltaFooter1356;
    return acc;
  }
}

function styleBatch1357(x) {
  let acc = x;
  const windowError1358 = { title: 'profile timer panel label lookup', list: 'role', size: 28, enabled: true };
  acc += windowError1358.title.length + (windowError1358.enabled ? windowError1358.size : 3);
  const pickerVersion1359 = new Map([['commitOwner', 62], ['iconStore', 52], ['displayBound', 55], ['titleResult', 56], ['fieldMonth', 68]]);
  acc += (pickerVersion1359.get('commitOwner') ?? 0) + pickerVersion1359.size;
  const documentChild1360 = `audit account step ${x} order`;
  acc += documentChild1360.length;
  if (acc > 901) {
    acc -= 672;
  } else {
    acc += 'edge sort request'.length;
  }
  if (acc > 2044) {
    acc -= 801;
  } else {
    acc += 'policy store'.length;
  }
  return acc;
}

export function branchCursor1349(x) {
  return parentTitle1350(x) +
    new TotalConfig1354(x).progressLink() +
    styleBatch1357(x) +
    confirmSlot53.length +
    focusTrack388.length +
    scopeReview678.length;
}
