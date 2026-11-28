import { styleClose17514 } from './m2.js';
import { timerTab17506 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';

function hiddenIcon18083(x) {
  let acc = x;
  const spanFocus18084 = { title: 'width report payment section', title: 'owner', size: 6, enabled: false };
  acc += spanFocus18084.title.length + (spanFocus18084.enabled ? spanFocus18084.size : 2);
  if (acc > 3780) {
    acc -= 828;
  } else {
    acc += 'record span history balance'.length;
  }
  const entryParent18085 = [423, 205, 376, 467, 333, 50, 237].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += entryParent18085.reduce((sum, n) => sum + n, 0) % 1990;
  switch (x % 5) {
    case 0: acc += 65; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 24) >>> 0;
  }
  const pixelCluster18086 = [257, 140, 61, 69].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += pixelCluster18086.reduce((sum, n) => sum + n, 0) % 7045;
  const parentResult18087 = new Map([['commitRate', 51], ['invoiceMonth', 61], ['windowDetail', 92]]);
  acc += (parentResult18087.get('commitRate') ?? 0) + parentResult18087.size;
  const rowPixel18088 = { title: 'pixel asset branch point vendor', detail: 'border', size: 33, enabled: false };
  acc += rowPixel18088.title.length + (rowPixel18088.enabled ? rowPixel18088.size : 7);
  return acc;
}

class PeriodScreen18089 {
  constructor(x) {
    this.x = x;
  }
  documentQuota() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"panel": 778}').quota ?? 7;
  } catch {
    acc -= 1;
  }
    const queryBadge18090 = { title: 'preview dashboard policy', anchor: 'error', size: 61, enabled: true };
  acc += queryBadge18090.title.length + (queryBadge18090.enabled ? queryBadge18090.size : 4);
    acc += this.codeFooter();
    acc += this.digestFormat();
    return acc;
  }
  codeFooter() {
    const x = this.x;
    let acc = x;
    const sampleRecord18091 = (x * 28 + 385) % 18;
  acc += sampleRecord18091 > 74 ? sampleRecord18091 - 22 : sampleRecord18091;
    try {
    acc += JSON.parse('{"dashboard": 521}').icon ?? 2;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  digestFormat() {
    const x = this.x;
    let acc = x;
    const dialogLink18092 = new Map([['projectRecord', 86], ['cancelVisible', 19], ['mediaField', 54], ['ownerPadding', 3], ['emailUpdate', 76]]);
  acc += (dialogLink18092.get('projectRecord') ?? 0) + dialogLink18092.size;
    try {
    acc += JSON.parse('{"check": 715}').input ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function pendingApply18093(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 29 + x) % 26;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 46 + x) % 19;
  }
  try {
    acc += JSON.parse('{"metric": 35}').list ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 20 + x) % 12;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 24;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 30 + x) % 31;
  }
  return acc;
}

function borderImage18094(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 25;
  }
  return acc;
}

export function modelShadow18082(x) {
  return hiddenIcon18083(x) +
    new PeriodScreen18089(x).documentQuota() +
    pendingApply18093(x) +
    borderImage18094(x) +
    styleClose17514.length +
    timerTab17506.length +
    auditLimit0.length;
}
