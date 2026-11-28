import { shiftStatus21310 } from './m4.js';
import { categoryHeight21263 } from './m1.js';
import { updateHover266 } from '../../core/m16.js';

function frameError21335(x) {
  let acc = x;
  const detailComment21336 = new Map([['userResult', 86], ['displayFormat', 43], ['displaySetting', 93], ['dateError', 82], ['profileCard', 76]]);
  acc += (detailComment21336.get('userResult') ?? 0) + detailComment21336.size;
  const hoverMargin21337 = [209, 33, 192, 480, 272].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += hoverMargin21337.reduce((sum, n) => sum + n, 0) % 6610;
  const modelEvent21338 = (x * 19 + 722) % 289;
  acc += modelEvent21338 > 103 ? modelEvent21338 - 50 : modelEvent21338;
  return acc;
}

function domainConfig21339(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 14;
  }
  switch (x % 5) {
    case 0: acc += 28; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 207) >>> 0;
  }
  if (acc > 4163) {
    acc -= 595;
  } else {
    acc += 'close timer'.length;
  }
  const limitToggle21340 = { title: 'customer comment menu buffer', period: 'status', size: 15, enabled: false };
  acc += limitToggle21340.title.length + (limitToggle21340.enabled ? limitToggle21340.size : 9);
  return acc;
}

class HeightFolder21341 {
  constructor(x) {
    this.x = x;
  }
  eventToggle() {
    const x = this.x;
    let acc = x;
    if (acc > 1863) {
    acc -= 139;
  } else {
    acc += 'value row user'.length;
  }
    switch (x % 4) {
    case 0: acc += 56; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 9) >>> 0;
  }
    const emailSearch21342 = { title: 'marker handle month scope region folder', buffer: 'region', size: 64, enabled: false };
  acc += emailSearch21342.title.length + (emailSearch21342.enabled ? emailSearch21342.size : 3);
    const cardFolder21343 = new Map([['auditEntry', 75], ['marginRole', 29], ['buttonBranch', 75], ['focusPoint', 60]]);
  acc += (cardFolder21343.get('auditEntry') ?? 0) + cardFolder21343.size;
    acc += this.styleSize();
    return acc;
  }
  styleSize() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 41; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 117) >>> 0;
  }
    const documentApply21344 = [234, 19, 203, 332, 355, 365, 439, 228].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += documentApply21344.reduce((sum, n) => sum + n, 0) % 993;
    for (let i = 0; i < 4; i++) {
    acc += (i * 67 + x) % 17;
  }
    const sectionCard21345 = (x * 28 + 931) % 351;
  acc += sectionCard21345 > 165 ? sectionCard21345 - 25 : sectionCard21345;
    return acc;
  }
}

function issueApply21346(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 43 + x) % 7;
  }
  if (acc > 4664) {
    acc -= 228;
  } else {
    acc += 'branch bound context thread'.length;
  }
  const paddingAccount21347 = `feature ${x} loader theme param user rule`;
  acc += paddingAccount21347.length;
  return acc;
}

class EntryCancel21348 {
  constructor(x) {
    this.x = x;
  }
  labelFile() {
    const x = this.x;
    let acc = x;
    const windowRequest21349 = (x * 97 + 92) % 67;
  acc += windowRequest21349 > 20 ? windowRequest21349 - 38 : windowRequest21349;
    try {
    acc += JSON.parse('{"amount": 532}').workspace ?? 2;
  } catch {
    acc -= 1;
  }
    acc += this.layoutScope();
    acc += this.balanceDraft();
    return acc;
  }
  layoutScope() {
    const x = this.x;
    let acc = x;
    const sheetDetail21350 = `share media media apply slot ${x} row`;
  acc += sheetDetail21350.length;
    const domainItem21351 = new Map([['featureRoute', 3], ['deltaMenu', 39], ['searchCustomer', 72], ['indexStep', 1], ['heightScope', 93]]);
  acc += (domainItem21351.get('featureRoute') ?? 0) + domainItem21351.size;
    return acc;
  }
  balanceDraft() {
    const x = this.x;
    let acc = x;
    const channelTrend21352 = (x * 22 + 274) % 390;
  acc += channelTrend21352 > 120 ? channelTrend21352 - 31 : channelTrend21352;
    const threadRule21353 = { title: 'owner preview token email badge', stream: 'request', size: 64, enabled: false };
  acc += threadRule21353.title.length + (threadRule21353.enabled ? threadRule21353.size : 7);
    return acc;
  }
}

function queueMerge21354(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 49 + x) % 31;
  }
  if (acc > 3088) {
    acc -= 615;
  } else {
    acc += 'history'.length;
  }
  return acc;
}

export function configSearch21334(x) {
  return frameError21335(x) +
    domainConfig21339(x) +
    new HeightFolder21341(x).eventToggle() +
    issueApply21346(x) +
    new EntryCancel21348(x).labelFile() +
    queueMerge21354(x) +
    shiftStatus21310.length +
    categoryHeight21263.length +
    updateHover266.length;
}
