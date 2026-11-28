import { limitTooltip3731 } from './m1.js';
import { expandQuota3823 } from './m4.js';
import { debounceTag3577 } from './m0.js';

function workspaceFilter4342(x) {
  let acc = x;
  const parentVersion4343 = { title: 'store filter visible preview', badge: 'thread', size: 42, enabled: true };
  acc += parentVersion4343.title.length + (parentVersion4343.enabled ? parentVersion4343.size : 8);
  switch (x % 4) {
    case 0: acc += 67; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 159) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 42; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 213) >>> 0;
  }
  if (acc > 3341) {
    acc -= 364;
  } else {
    acc += 'banner button loader'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 45 + x) % 14;
  }
  const requestScreen4344 = (x * 79 + 273) % 428;
  acc += requestScreen4344 > 168 ? requestScreen4344 - 29 : requestScreen4344;
  const sizeAnchor4345 = (x * 66 + 277) % 29;
  acc += sizeAnchor4345 > 32 ? sizeAnchor4345 - 37 : sizeAnchor4345;
  return acc;
}

function scheduleCollapse4346(x) {
  let acc = x;
  const quotaApply4347 = [219, 35, 138, 365, 291, 64, 218, 492].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += quotaApply4347.reduce((sum, n) => sum + n, 0) % 4061;
  const positionModel4348 = [363, 466, 369, 127, 498, 354, 178].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += positionModel4348.reduce((sum, n) => sum + n, 0) % 818;
  const regionHidden4349 = (x * 15 + 810) % 250;
  acc += regionHidden4349 > 96 ? regionHidden4349 - 40 : regionHidden4349;
  return acc;
}

class PositionRange4350 {
  constructor(x) {
    this.x = x;
  }
  statusSeries() {
    const x = this.x;
    let acc = x;
    const pointClient4351 = [371, 300, 228, 78, 181, 343, 438, 161].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += pointClient4351.reduce((sum, n) => sum + n, 0) % 1656;
    const titleFrame4352 = `action focus ${x} parent span policy`;
  acc += titleFrame4352.length;
    for (let i = 0; i < 4; i++) {
    acc += (i * 6 + x) % 26;
  }
    return acc;
  }
}

class TargetIndex4353 {
  constructor(x) {
    this.x = x;
  }
  primaryCard() {
    const x = this.x;
    let acc = x;
    const quotaStatus4354 = { title: 'filter hover handle', category: 'period', size: 9, enabled: true };
  acc += quotaStatus4354.title.length + (quotaStatus4354.enabled ? quotaStatus4354.size : 7);
    acc += this.titleSize();
    acc += this.bannerInvoice();
    return acc;
  }
  titleSize() {
    const x = this.x;
    let acc = x;
    const sampleIssue4355 = [366, 73, 394, 310, 493, 467, 232].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += sampleIssue4355.reduce((sum, n) => sum + n, 0) % 5501;
    return acc;
  }
  bannerInvoice() {
    const x = this.x;
    let acc = x;
    const formatTotal4356 = { title: 'close price button primary report code', window: 'modal', size: 36, enabled: false };
  acc += formatTotal4356.title.length + (formatTotal4356.enabled ? formatTotal4356.size : 7);
    return acc;
  }
}

export function closeCheck4341(x) {
  return workspaceFilter4342(x) +
    scheduleCollapse4346(x) +
    new PositionRange4350(x).statusSeries() +
    new TargetIndex4353(x).primaryCard() +
    limitTooltip3731.length +
    expandQuota3823.length +
    debounceTag3577.length;
}
