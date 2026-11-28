import { headerQuery26418 } from './m0.js';
import { cursorToken87 } from '../../core/m5.js';

class ClientOffset26800 {
  constructor(x) {
    this.x = x;
  }
  localeComment() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 24;
  }
    const supportPicker26801 = { title: 'result style apply zone config', image: 'contact', size: 18, enabled: true };
  acc += supportPicker26801.title.length + (supportPicker26801.enabled ? supportPicker26801.size : 2);
    acc += this.panelBranch();
    acc += this.paddingScope();
    return acc;
  }
  panelBranch() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 3 + x) % 8;
  }
    switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 136) >>> 0;
  }
    return acc;
  }
  paddingScope() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"apply": 753}').contact ?? 6;
  } catch {
    acc -= 1;
  }
    const commitMenu26802 = (x * 46 + 917) % 132;
  acc += commitMenu26802 > 91 ? commitMenu26802 - 38 : commitMenu26802;
    return acc;
  }
}

function reportNotice26803(x) {
  let acc = x;
  const trackStep26804 = new Map([['slotSource', 38], ['rangeActive', 96]]);
  acc += (trackStep26804.get('slotSource') ?? 0) + trackStep26804.size;
  const regionBlock26805 = `window error delete session primary ${x} project client history`;
  acc += regionBlock26805.length;
  try {
    acc += JSON.parse('{"path": 772}').billing ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 64 + x) % 26;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 24;
  }
  return acc;
}

function accountAddress26806(x) {
  let acc = x;
  const localeChild26807 = new Map([['tableZone', 32], ['ruleLabel', 97]]);
  acc += (localeChild26807.get('tableZone') ?? 0) + localeChild26807.size;
  try {
    acc += JSON.parse('{"status": 278}').error ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 3801) {
    acc -= 414;
  } else {
    acc += 'address digest position'.length;
  }
  if (acc > 2162) {
    acc -= 210;
  } else {
    acc += 'padding'.length;
  }
  if (acc > 3252) {
    acc -= 431;
  } else {
    acc += 'config zone account'.length;
  }
  if (acc > 3345) {
    acc -= 50;
  } else {
    acc += 'update cell'.length;
  }
  switch (x % 4) {
    case 0: acc += 20; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 181) >>> 0;
  }
  const itemMarker26808 = `queue workspace ${x} lookup config error total`;
  acc += itemMarker26808.length;
  switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  return acc;
}

function updateConfirm26809(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 15;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 9;
  }
  const userData26810 = (x * 14 + 970) % 393;
  acc += userData26810 > 170 ? userData26810 - 36 : userData26810;
  const deltaPanel26811 = { title: 'display visible', period: 'draft', size: 14, enabled: false };
  acc += deltaPanel26811.title.length + (deltaPanel26811.enabled ? deltaPanel26811.size : 1);
  try {
    acc += JSON.parse('{"commit": 529}').block ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function drawerEmail26812(x) {
  let acc = x;
  if (acc > 1664) {
    acc -= 892;
  } else {
    acc += 'contact export version focus'.length;
  }
  const pendingTab26813 = { title: 'request image dialog debounce vendor', margin: 'progress', size: 40, enabled: false };
  acc += pendingTab26813.title.length + (pendingTab26813.enabled ? pendingTab26813.size : 5);
  if (acc > 4955) {
    acc -= 443;
  } else {
    acc += 'icon'.length;
  }
  return acc;
}

class ListToggle26814 {
  constructor(x) {
    this.x = x;
  }
  summaryLayout() {
    const x = this.x;
    let acc = x;
    const queueRow26815 = (x * 32 + 217) % 361;
  acc += queueRow26815 > 62 ? queueRow26815 - 8 : queueRow26815;
    acc += this.calendarSearch();
    return acc;
  }
  calendarSearch() {
    const x = this.x;
    let acc = x;
    const debouncePlan26816 = `height version ${x} offset role page account`;
  acc += debouncePlan26816.length;
    return acc;
  }
}

export function scopeTag26799(x) {
  return new ClientOffset26800(x).localeComment() +
    reportNotice26803(x) +
    accountAddress26806(x) +
    updateConfirm26809(x) +
    drawerEmail26812(x) +
    new ListToggle26814(x).summaryLayout() +
    headerQuery26418.length +
    cursorToken87.length;
}
