import { debounceTime as rxDebounceTime, fromEvent as rxFromEvent, merge as rxMerge } from 'rxjs';
import { pointQuery28298 } from './m1.js';
import { expandFeature24 } from '../../core/m2.js';

function shadowSize28482(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 52; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 254) >>> 0;
  }
  const userField28483 = { title: 'flag billing', hidden: 'feature', size: 1, enabled: true };
  acc += userField28483.title.length + (userField28483.enabled ? userField28483.size : 2);
  switch (x % 3) {
    case 0: acc += 60; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 117) >>> 0;
  }
  try {
    acc += JSON.parse('{"close": 439}').period ?? 5;
  } catch {
    acc -= 1;
  }
  const loaderStore28484 = `title tooltip group report progress ${x} value display page source`;
  acc += loaderStore28484.length;
  return acc;
}

class TeamRoute28485 {
  constructor(x) {
    this.x = x;
  }
  digestStyle() {
    const x = this.x;
    let acc = x;
    const headerPending28486 = { title: 'confirm rule support', calendar: 'support', size: 15, enabled: false };
  acc += headerPending28486.title.length + (headerPending28486.enabled ? headerPending28486.size : 3);
    const previewSearch28487 = new Map([['spanChannel', 73], ['inputBilling', 89], ['borderBuffer', 43]]);
  acc += (previewSearch28487.get('spanChannel') ?? 0) + previewSearch28487.size;
    acc += this.taskSection();
    return acc;
  }
  taskSection() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"preview": 101}').loader ?? 8;
  } catch {
    acc -= 1;
  }
    const iconCancel28488 = new Map([['buttonDate', 24], ['errorCancel', 43]]);
  acc += (iconCancel28488.get('buttonDate') ?? 0) + iconCancel28488.size;
    return acc;
  }
}

class ItemTab28489 {
  constructor(x) {
    this.x = x;
  }
  dateTicket() {
    const x = this.x;
    let acc = x;
    const pageWindow28490 = new Map([['cardOrder', 64], ['previewChart', 48], ['draftItem', 98], ['pathModel', 63], ['shiftSpan', 57]]);
  acc += (pageWindow28490.get('cardOrder') ?? 0) + pageWindow28490.size;
    if (acc > 2209) {
    acc -= 789;
  } else {
    acc += 'delete'.length;
  }
    if (acc > 2494) {
    acc -= 88;
  } else {
    acc += 'row'.length;
  }
    try {
    acc += JSON.parse('{"height": 480}').primary ?? 5;
  } catch {
    acc -= 1;
  }
    const noticeChart28491 = `content stream expand code ${x} preview`;
  acc += noticeChart28491.length;
    try {
    acc += JSON.parse('{"number": 142}').search ?? 2;
  } catch {
    acc -= 1;
  }
    const tooltipMarker28492 = [468, 217, 499].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += tooltipMarker28492.reduce((sum, n) => sum + n, 0) % 4498;
    return acc;
  }
}

function labelWidth28493(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 41 + x) % 30;
  }
  if (acc > 366) {
    acc -= 986;
  } else {
    acc += 'schedule draft request store'.length;
  }
  const selectFilter28494 = [35, 444, 23, 45, 291].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += selectFilter28494.reduce((sum, n) => sum + n, 0) % 6820;
  return acc;
}

function windowTrack28495(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"target": 761}').config ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 70; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 43) >>> 0;
  }
  return acc;
}

export function edgeWorkspace28481(x) {
  return shadowSize28482(x) +
    new TeamRoute28485(x).digestStyle() +
    new ItemTab28489(x).dateTicket() +
    labelWidth28493(x) +
    windowTrack28495(x) +
    rxDebounceTime.length +
    rxFromEvent.length +
    rxMerge.length +
    pointQuery28298.length +
    expandFeature24.length;
}
