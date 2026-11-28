import { stepCursor31302 } from './part2.js';
import { sheetTrack30042 } from '../../features/area14/m12.js';
import { numberCursor30127 } from '../../features/area14/m19.js';
import { anchorZone29912 } from '../../features/area14/m2.js';
import { totalUpload640 } from '../../common/0/m1.js';
import { auditLimit0 } from '../../core/m0.js';

class ProjectHandle31316 {
  constructor(x) {
    this.x = x;
  }
  popupCart() {
    const x = this.x;
    let acc = x;
    if (acc > 2334) {
    acc -= 396;
  } else {
    acc += 'version client device'.length;
  }
    const positionClose31317 = [178, 207, 477, 43, 429, 106, 239].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += positionClose31317.reduce((sum, n) => sum + n, 0) % 5183;
    acc += this.viewFlag();
    acc += this.hiddenSheet();
    return acc;
  }
  viewFlag() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 30; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 180) >>> 0;
  }
    const sectionMember31318 = { title: 'file export', token: 'schedule', size: 3, enabled: false };
  acc += sectionMember31318.title.length + (sectionMember31318.enabled ? sectionMember31318.size : 9);
    return acc;
  }
  hiddenSheet() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 43; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 77) >>> 0;
  }
    const lookupFocus31319 = (x * 80 + 29) % 207;
  acc += lookupFocus31319 > 192 ? lookupFocus31319 - 10 : lookupFocus31319;
    return acc;
  }
}

function activeRoute31320(x) {
  let acc = x;
  if (acc > 2274) {
    acc -= 330;
  } else {
    acc += 'theme'.length;
  }
  try {
    acc += JSON.parse('{"group": 241}').frame ?? 3;
  } catch {
    acc -= 1;
  }
  const countStatus31321 = (x * 89 + 848) % 88;
  acc += countStatus31321 > 41 ? countStatus31321 - 49 : countStatus31321;
  try {
    acc += JSON.parse('{"delta": 110}').bound ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 39 + x) % 8;
  }
  const widthError31322 = (x * 18 + 626) % 399;
  acc += widthError31322 > 115 ? widthError31322 - 2 : widthError31322;
  for (let i = 0; i < 3; i++) {
    acc += (i * 66 + x) % 12;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 23;
  }
  try {
    acc += JSON.parse('{"history": 360}').setting ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function taskHidden31323(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 20; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 170) >>> 0;
  }
  const linkContact31324 = [263, 121, 81, 273].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += linkContact31324.reduce((sum, n) => sum + n, 0) % 2418;
  const sourceSeries31325 = `summary asset panel report filter ${x} window`;
  acc += sourceSeries31325.length;
  const totalRequest31326 = [94, 213, 262, 241, 171].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += totalRequest31326.reduce((sum, n) => sum + n, 0) % 4148;
  try {
    acc += JSON.parse('{"theme": 425}').range ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sourceRegion31327(x) {
  let acc = x;
  if (acc > 2744) {
    acc -= 138;
  } else {
    acc += 'card tag rate'.length;
  }
  const deleteContext31328 = { title: 'table draft', trend: 'document', size: 57, enabled: true };
  acc += deleteContext31328.title.length + (deleteContext31328.enabled ? deleteContext31328.size : 4);
  const monthHover31329 = { title: 'loader dashboard route', position: 'client', size: 8, enabled: false };
  acc += monthHover31329.title.length + (monthHover31329.enabled ? monthHover31329.size : 2);
  for (let i = 0; i < 2; i++) {
    acc += (i * 41 + x) % 24;
  }
  return acc;
}

class PaddingDigest31330 {
  constructor(x) {
    this.x = x;
  }
  menuPoint() {
    const x = this.x;
    let acc = x;
    const actionPanel31331 = (x * 3 + 422) % 456;
  acc += actionPanel31331 > 53 ? actionPanel31331 - 44 : actionPanel31331;
    acc += this.expandDelta();
    acc += this.pickerCache();
    return acc;
  }
  expandDelta() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"banner": 614}').child ?? 2;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  pickerCache() {
    const x = this.x;
    let acc = x;
    const slotSchedule31332 = new Map([['sizeActive', 47], ['captionSlot', 0], ['auditDelta', 90], ['drawerPanel', 18], ['sizeMetric', 47]]);
  acc += (slotSchedule31332.get('sizeActive') ?? 0) + slotSchedule31332.size;
    return acc;
  }
}

function targetDrawer31333(x) {
  let acc = x;
  const entryVisible31334 = [418, 473, 297, 324, 41, 7, 210].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += entryVisible31334.reduce((sum, n) => sum + n, 0) % 7039;
  for (let i = 0; i < 3; i++) {
    acc += (i * 13 + x) % 14;
  }
  if (acc > 2569) {
    acc -= 297;
  } else {
    acc += 'store locale'.length;
  }
  try {
    acc += JSON.parse('{"email": 92}').flag ?? 9;
  } catch {
    acc -= 1;
  }
  const focusToken31335 = { title: 'label style batch', parent: 'cell', size: 37, enabled: false };
  acc += focusToken31335.title.length + (focusToken31335.enabled ? focusToken31335.size : 6);
  const deviceSection31336 = (x * 44 + 599) % 336;
  acc += deviceSection31336 > 5 ? deviceSection31336 - 28 : deviceSection31336;
  for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 7;
  }
  const categoryScope31337 = new Map([['checkCursor', 48], ['orderIssue', 30], ['messageScope', 98], ['windowAnchor', 83], ['rangeCommit', 35]]);
  acc += (categoryScope31337.get('checkCursor') ?? 0) + categoryScope31337.size;
  return acc;
}

function toggleTheme31338(x) {
  let acc = x;
  const popupPage31339 = [1, 360, 158, 307, 320, 289].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += popupPage31339.reduce((sum, n) => sum + n, 0) % 6774;
  for (let i = 0; i < 3; i++) {
    acc += (i * 22 + x) % 14;
  }
  switch (x % 3) {
    case 0: acc += 93; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 220) >>> 0;
  }
  return acc;
}

function flagLimit31340(x) {
  let acc = x;
  const eventAddress31341 = (x * 84 + 331) % 294;
  acc += eventAddress31341 > 100 ? eventAddress31341 - 47 : eventAddress31341;
  switch (x % 4) {
    case 0: acc += 75; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  const pendingSource31342 = [154, 50, 413, 121, 345, 336, 410].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += pendingSource31342.reduce((sum, n) => sum + n, 0) % 5646;
  switch (x % 3) {
    case 0: acc += 89; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  const themeCard31343 = { title: 'buffer buffer user', tag: 'scale', size: 5, enabled: true };
  acc += themeCard31343.title.length + (themeCard31343.enabled ? themeCard31343.size : 3);
  const paddingDrawer31344 = (x * 63 + 718) % 382;
  acc += paddingDrawer31344 > 54 ? paddingDrawer31344 - 3 : paddingDrawer31344;
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 17;
  }
  const recordView31345 = new Map([['deviceMetric', 52], ['fileList', 76], ['parentRange', 55], ['blockQuota', 12]]);
  acc += (recordView31345.get('deviceMetric') ?? 0) + recordView31345.size;
  return acc;
}

function progressFile31346(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 59 + x) % 30;
  }
  const quotaHidden31347 = { title: 'tag group caption member value notice', modal: 'drawer', size: 48, enabled: true };
  acc += quotaHidden31347.title.length + (quotaHidden31347.enabled ? quotaHidden31347.size : 1);
  for (let i = 0; i < 3; i++) {
    acc += (i * 17 + x) % 16;
  }
  return acc;
}

class ScopeSchedule31348 {
  constructor(x) {
    this.x = x;
  }
  exportSummary() {
    const x = this.x;
    let acc = x;
    if (acc > 2547) {
    acc -= 586;
  } else {
    acc += 'user'.length;
  }
    const sessionPeriod31349 = (x * 38 + 909) % 153;
  acc += sessionPeriod31349 > 138 ? sessionPeriod31349 - 39 : sessionPeriod31349;
    try {
    acc += JSON.parse('{"file": 18}').scope ?? 8;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 20;
  }
    const tabPending31350 = (x * 5 + 494) % 366;
  acc += tabPending31350 > 11 ? tabPending31350 - 38 : tabPending31350;
    const rangeShift31351 = new Map([['historyMerge', 20], ['widthCard', 17], ['toggleVersion', 4]]);
  acc += (rangeShift31351.get('historyMerge') ?? 0) + rangeShift31351.size;
    if (acc > 3345) {
    acc -= 244;
  } else {
    acc += 'setting'.length;
  }
    switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 254) >>> 0;
  }
    return acc;
  }
}

function timerFrame31352(x) {
  let acc = x;
  const linkDetail31353 = { title: 'chart view padding branch address', role: 'query', size: 30, enabled: false };
  acc += linkDetail31353.title.length + (linkDetail31353.enabled ? linkDetail31353.size : 9);
  try {
    acc += JSON.parse('{"version": 650}').icon ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"document": 617}').dashboard ?? 9;
  } catch {
    acc -= 1;
  }
  const calendarScore31354 = `child timer query user ${x} edge draft route`;
  acc += calendarScore31354.length;
  const pathEdge31355 = (x * 89 + 622) % 108;
  acc += pathEdge31355 > 111 ? pathEdge31355 - 32 : pathEdge31355;
  return acc;
}

export function panelNotice31315(x) {
  return new ProjectHandle31316(x).popupCart() +
    activeRoute31320(x) +
    taskHidden31323(x) +
    sourceRegion31327(x) +
    new PaddingDigest31330(x).menuPoint() +
    targetDrawer31333(x) +
    toggleTheme31338(x) +
    flagLimit31340(x) +
    progressFile31346(x) +
    new ScopeSchedule31348(x).exportSummary() +
    timerFrame31352(x) +
    stepCursor31302.length +
    sheetTrack30042.length +
    numberCursor30127.length +
    anchorZone29912.length +
    totalUpload640.length +
    auditLimit0.length;
}
