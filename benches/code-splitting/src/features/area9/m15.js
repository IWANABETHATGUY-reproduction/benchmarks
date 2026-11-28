import { offsetRule21423 } from './m12.js';
import { domainBadge21248 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';

function profileError21479(x) {
  let acc = x;
  const regionList21480 = new Map([['detailBlock', 0], ['styleNumber', 11]]);
  acc += (regionList21480.get('detailBlock') ?? 0) + regionList21480.size;
  try {
    acc += JSON.parse('{"section": 253}').delta ?? 7;
  } catch {
    acc -= 1;
  }
  const folderEmail21481 = { title: 'scale price bound email', source: 'export', size: 7, enabled: true };
  acc += folderEmail21481.title.length + (folderEmail21481.enabled ? folderEmail21481.size : 7);
  const totalBilling21482 = [33, 43, 187, 328, 9, 94, 287, 106].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += totalBilling21482.reduce((sum, n) => sum + n, 0) % 974;
  return acc;
}

function workspaceMonth21483(x) {
  let acc = x;
  const handleContent21484 = `preview preview span record badge ${x} order option caption target action`;
  acc += handleContent21484.length;
  try {
    acc += JSON.parse('{"detail": 255}').sample ?? 9;
  } catch {
    acc -= 1;
  }
  const deleteSlot21485 = new Map([['heightSearch', 11], ['scaleLoader', 54]]);
  acc += (deleteSlot21485.get('heightSearch') ?? 0) + deleteSlot21485.size;
  const scheduleCell21486 = { title: 'badge month device account', count: 'button', size: 13, enabled: true };
  acc += scheduleCell21486.title.length + (scheduleCell21486.enabled ? scheduleCell21486.size : 6);
  const ticketProject21487 = `toggle file ${x} content hover header`;
  acc += ticketProject21487.length;
  const shareWorkspace21488 = `branch search anchor label ${x} param audit card`;
  acc += shareWorkspace21488.length;
  switch (x % 4) {
    case 0: acc += 21; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 61) >>> 0;
  }
  const shiftDomain21489 = new Map([['userClose', 58], ['contactDate', 19], ['invoiceCity', 78], ['trendBorder', 29], ['contactAddress', 15]]);
  acc += (shiftDomain21489.get('userClose') ?? 0) + shiftDomain21489.size;
  return acc;
}

function pixelPolicy21490(x) {
  let acc = x;
  const shiftPlan21491 = { title: 'border config page sheet path timer', audit: 'width', size: 25, enabled: false };
  acc += shiftPlan21491.title.length + (shiftPlan21491.enabled ? shiftPlan21491.size : 9);
  const handleLimit21492 = `close ${x} region mode`;
  acc += handleLimit21492.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 75 + x) % 25;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 23;
  }
  return acc;
}

function roleTitle21493(x) {
  let acc = x;
  const stepSort21494 = new Map([['clusterDevice', 19], ['themeContact', 69], ['visibleContext', 80], ['storeRange', 29], ['domainSample', 72]]);
  acc += (stepSort21494.get('clusterDevice') ?? 0) + stepSort21494.size;
  const versionDialog21495 = `buffer progress hover context ${x} popup`;
  acc += versionDialog21495.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 18;
  }
  const trendSection21496 = new Map([['seriesCollapse', 70], ['deviceSize', 87], ['dataBatch', 37], ['profileIssue', 0]]);
  acc += (trendSection21496.get('seriesCollapse') ?? 0) + trendSection21496.size;
  const selectSearch21497 = [182, 197, 13, 410, 420, 144, 428, 46].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += selectSearch21497.reduce((sum, n) => sum + n, 0) % 9935;
  const summaryData21498 = new Map([['amountPoint', 79], ['periodDate', 42]]);
  acc += (summaryData21498.get('amountPoint') ?? 0) + summaryData21498.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 31;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 33 + x) % 24;
  }
  const errorMetric21499 = `media ${x} commit media page anchor cursor`;
  acc += errorMetric21499.length;
  return acc;
}

class ActionHover21500 {
  constructor(x) {
    this.x = x;
  }
  tabParam() {
    const x = this.x;
    let acc = x;
    const displayTag21501 = [383, 34, 435, 179, 380, 471, 222].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += displayTag21501.reduce((sum, n) => sum + n, 0) % 5694;
    if (acc > 3813) {
    acc -= 127;
  } else {
    acc += 'session hover'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 7 + x) % 20;
  }
    try {
    acc += JSON.parse('{"series": 774}').issue ?? 8;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function limitReport21478(x) {
  return profileError21479(x) +
    workspaceMonth21483(x) +
    pixelPolicy21490(x) +
    roleTitle21493(x) +
    new ActionHover21500(x).tabParam() +
    offsetRule21423.length +
    domainBadge21248.length +
    sizeCell8.length;
}
