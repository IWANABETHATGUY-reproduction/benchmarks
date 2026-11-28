import { scheduleEditor116 } from './m6.js';

function loaderComment239(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 47; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 146) >>> 0;
  }
  const fieldLimit240 = new Map([['colorZone', 38], ['documentBranch', 86]]);
  acc += (fieldLimit240.get('colorZone') ?? 0) + fieldLimit240.size;
  return acc;
}

function sessionMode241(x) {
  let acc = x;
  const buttonSection242 = `mode flag ${x} chart device domain owner commit`;
  acc += buttonSection242.length;
  switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 49) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 17;
  }
  if (acc > 732) {
    acc -= 473;
  } else {
    acc += 'expand setting'.length;
  }
  const linkPath243 = { title: 'template update', label: 'query', size: 22, enabled: false };
  acc += linkPath243.title.length + (linkPath243.enabled ? linkPath243.size : 2);
  const contentPlan244 = { title: 'issue panel customer border section list', detail: 'update', size: 55, enabled: true };
  acc += contentPlan244.title.length + (contentPlan244.enabled ? contentPlan244.size : 1);
  const pendingLocale245 = `score child upload format ${x} number customer query channel content`;
  acc += pendingLocale245.length;
  const markerScore246 = { title: 'section hover asset client request device', debounce: 'domain', size: 62, enabled: false };
  acc += markerScore246.title.length + (markerScore246.enabled ? markerScore246.size : 5);
  try {
    acc += JSON.parse('{"support": 586}').profile ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

class ScaleCalendar247 {
  constructor(x) {
    this.x = x;
  }
  paramTrack() {
    const x = this.x;
    let acc = x;
    const stepDraft248 = new Map([['viewDate', 25], ['updateIssue', 31], ['tableSupport', 72], ['ratePicker', 33]]);
  acc += (stepDraft248.get('viewDate') ?? 0) + stepDraft248.size;
    const threadTooltip249 = (x * 38 + 368) % 352;
  acc += threadTooltip249 > 147 ? threadTooltip249 - 23 : threadTooltip249;
    const calendarFlag250 = new Map([['workspaceHover', 31], ['pointPlan', 30], ['shadowTarget', 39]]);
  acc += (calendarFlag250.get('workspaceHover') ?? 0) + calendarFlag250.size;
    acc += this.edgeClose();
    acc += this.boundUpload();
    return acc;
  }
  edgeClose() {
    const x = this.x;
    let acc = x;
    const cartImage251 = `cart number menu shift ${x} range audit anchor`;
  acc += cartImage251.length;
    for (let i = 0; i < 3; i++) {
    acc += (i * 50 + x) % 25;
  }
    if (acc > 3267) {
    acc -= 252;
  } else {
    acc += 'layout notice apply position'.length;
  }
    return acc;
  }
  boundUpload() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"frame": 872}').check ?? 1;
  } catch {
    acc -= 1;
  }
    const shiftDisplay252 = [78, 175, 336, 169, 200, 289].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += shiftDisplay252.reduce((sum, n) => sum + n, 0) % 1597;
    switch (x % 4) {
    case 0: acc += 65; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 171) >>> 0;
  }
    return acc;
  }
}

function modelDevice253(x) {
  let acc = x;
  if (acc > 2545) {
    acc -= 494;
  } else {
    acc += 'sort document invoice preview'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 58 + x) % 25;
  }
  return acc;
}

export function deviceAction238(x) {
  return loaderComment239(x) +
    sessionMode241(x) +
    new ScaleCalendar247(x).paramTrack() +
    modelDevice253(x) +
    scheduleEditor116.length;
}
