import { categoryHeight21263 } from './m1.js';
import { domainBadge21248 } from './m0.js';
import { rowContext254 } from '../../core/m15.js';

class TargetLookup21300 {
  constructor(x) {
    this.x = x;
  }
  actionContent() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"border": 917}').check ?? 6;
  } catch {
    acc -= 1;
  }
    if (acc > 1385) {
    acc -= 943;
  } else {
    acc += 'message owner'.length;
  }
    if (acc > 1040) {
    acc -= 446;
  } else {
    acc += 'child chart modal record'.length;
  }
    const imageIssue21301 = { title: 'debounce score group position', date: 'select', size: 58, enabled: true };
  acc += imageIssue21301.title.length + (imageIssue21301.enabled ? imageIssue21301.size : 2);
    for (let i = 0; i < 3; i++) {
    acc += (i * 59 + x) % 28;
  }
    const sessionMetric21302 = [362, 273, 265, 194].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += sessionMetric21302.reduce((sum, n) => sum + n, 0) % 5811;
    if (acc > 3901) {
    acc -= 400;
  } else {
    acc += 'detail tab scale'.length;
  }
    return acc;
  }
}

function visibleQuota21303(x) {
  let acc = x;
  if (acc > 1594) {
    acc -= 918;
  } else {
    acc += 'asset'.length;
  }
  try {
    acc += JSON.parse('{"zone": 535}').loader ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 28; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 72) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 18;
  }
  switch (x % 3) {
    case 0: acc += 73; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 30) >>> 0;
  }
  const settingSupport21304 = [51, 267, 5, 233, 367, 60, 294].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += settingSupport21304.reduce((sum, n) => sum + n, 0) % 1250;
  const layoutBadge21305 = { title: 'thread stream', count: 'month', size: 51, enabled: true };
  acc += layoutBadge21305.title.length + (layoutBadge21305.enabled ? layoutBadge21305.size : 3);
  switch (x % 5) {
    case 0: acc += 73; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  return acc;
}

function shadowDelete21306(x) {
  let acc = x;
  const panelClose21307 = [339, 131, 127, 230, 346, 99, 487, 152].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += panelClose21307.reduce((sum, n) => sum + n, 0) % 2685;
  const offsetAudit21308 = { title: 'cancel price rule', page: 'quota', size: 53, enabled: true };
  acc += offsetAudit21308.title.length + (offsetAudit21308.enabled ? offsetAudit21308.size : 9);
  try {
    acc += JSON.parse('{"calendar": 34}').workspace ?? 9;
  } catch {
    acc -= 1;
  }
  const confirmTrend21309 = { title: 'visible asset config progress', primary: 'quota', size: 63, enabled: false };
  acc += confirmTrend21309.title.length + (confirmTrend21309.enabled ? confirmTrend21309.size : 8);
  return acc;
}

export function pickerColor21299(x) {
  return new TargetLookup21300(x).actionContent() +
    visibleQuota21303(x) +
    shadowDelete21306(x) +
    categoryHeight21263.length +
    domainBadge21248.length +
    rowContext254.length;
}
