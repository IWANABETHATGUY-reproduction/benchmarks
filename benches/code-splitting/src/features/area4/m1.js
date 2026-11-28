import { expandFeature24 } from '../../core/m2.js';

class CaptionEdge12382 {
  constructor(x) {
    this.x = x;
  }
  taskCollapse() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 74; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 116) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 20 + x) % 26;
  }
    const spanTeam12383 = (x * 80 + 620) % 419;
  acc += spanTeam12383 > 64 ? spanTeam12383 - 3 : spanTeam12383;
    const updateSummary12384 = (x * 5 + 563) % 178;
  acc += updateSummary12384 > 197 ? updateSummary12384 - 36 : updateSummary12384;
    if (acc > 3072) {
    acc -= 256;
  } else {
    acc += 'thread flag route'.length;
  }
    acc += this.channelSchedule();
    return acc;
  }
  channelSchedule() {
    const x = this.x;
    let acc = x;
    if (acc > 3485) {
    acc -= 876;
  } else {
    acc += 'search popup'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 70 + x) % 7;
  }
    if (acc > 2347) {
    acc -= 760;
  } else {
    acc += 'billing'.length;
  }
    const calendarEvent12385 = `series delta ${x} history plan layout dialog`;
  acc += calendarEvent12385.length;
    for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 26;
  }
    return acc;
  }
}

function auditHandle12386(x) {
  let acc = x;
  const mergeAudit12387 = `member setting ${x} filter`;
  acc += mergeAudit12387.length;
  const menuGroup12388 = [458, 407, 394, 446].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += menuGroup12388.reduce((sum, n) => sum + n, 0) % 4056;
  const editorBuffer12389 = (x * 33 + 129) % 102;
  acc += editorBuffer12389 > 127 ? editorBuffer12389 - 6 : editorBuffer12389;
  const totalTask12390 = `data invoice schedule ${x} padding theme`;
  acc += totalTask12390.length;
  const indexFilter12391 = { title: 'category child order domain cursor', message: 'contact', size: 20, enabled: true };
  acc += indexFilter12391.title.length + (indexFilter12391.enabled ? indexFilter12391.size : 5);
  try {
    acc += JSON.parse('{"marker": 685}').cursor ?? 7;
  } catch {
    acc -= 1;
  }
  const screenOrder12392 = (x * 47 + 219) % 387;
  acc += screenOrder12392 > 94 ? screenOrder12392 - 9 : screenOrder12392;
  return acc;
}

function drawerRow12393(x) {
  let acc = x;
  const codeToggle12394 = [34, 236, 183, 270, 493, 235, 374, 470].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += codeToggle12394.reduce((sum, n) => sum + n, 0) % 9171;
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 113) >>> 0;
  }
  try {
    acc += JSON.parse('{"file": 435}').toggle ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 9;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 28 + x) % 9;
  }
  return acc;
}

function versionPadding12395(x) {
  let acc = x;
  const sessionDetail12396 = (x * 31 + 577) % 401;
  acc += sessionDetail12396 > 130 ? sessionDetail12396 - 8 : sessionDetail12396;
  const draftSource12397 = new Map([['dateMedia', 69], ['versionCell', 10], ['ruleCollapse', 17]]);
  acc += (draftSource12397.get('dateMedia') ?? 0) + draftSource12397.size;
  switch (x % 3) {
    case 0: acc += 84; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 168) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 72; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 8) >>> 0;
  }
  const zoneDialog12398 = `summary delete tab border ${x} query domain merge series workspace`;
  acc += zoneDialog12398.length;
  const limitSetting12399 = [490, 170, 163, 493, 207].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += limitSetting12399.reduce((sum, n) => sum + n, 0) % 2931;
  return acc;
}

function paddingDrawer12400(x) {
  let acc = x;
  if (acc > 1887) {
    acc -= 593;
  } else {
    acc += 'contact tag badge frame'.length;
  }
  const paramCursor12401 = `policy edge update ${x} expand row`;
  acc += paramCursor12401.length;
  const featureThread12402 = `workspace window cache document ${x} toggle price`;
  acc += featureThread12402.length;
  const sectionDocument12403 = (x * 4 + 286) % 275;
  acc += sectionDocument12403 > 20 ? sectionDocument12403 - 24 : sectionDocument12403;
  return acc;
}

export function buttonConfig12381(x) {
  return new CaptionEdge12382(x).taskCollapse() +
    auditHandle12386(x) +
    drawerRow12393(x) +
    versionPadding12395(x) +
    paddingDrawer12400(x) +
    expandFeature24.length;
}
