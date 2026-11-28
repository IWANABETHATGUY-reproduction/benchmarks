import { branchItem24071 } from './part3.js';
import { commitDelta22870 } from '../../features/area10/m5.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { quotaDevice724 } from '../../common/0/m9.js';

function captionCollapse24075(x) {
  let acc = x;
  if (acc > 707) {
    acc -= 769;
  } else {
    acc += 'hover'.length;
  }
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 226) >>> 0;
  }
  const applyCaption24076 = (x * 73 + 717) % 300;
  acc += applyCaption24076 > 80 ? applyCaption24076 - 4 : applyCaption24076;
  const dashboardAsset24077 = (x * 13 + 588) % 258;
  acc += dashboardAsset24077 > 64 ? dashboardAsset24077 - 24 : dashboardAsset24077;
  return acc;
}

class PlanPending24078 {
  constructor(x) {
    this.x = x;
  }
  popupPadding() {
    const x = this.x;
    let acc = x;
    const hiddenDebounce24079 = new Map([['stepAmount', 42], ['displayWidth', 87], ['progressNumber', 70], ['sessionClose', 8], ['tableTable', 40]]);
  acc += (hiddenDebounce24079.get('stepAmount') ?? 0) + hiddenDebounce24079.size;
    const anchorBalance24080 = { title: 'request update apply', label: 'error', size: 37, enabled: false };
  acc += anchorBalance24080.title.length + (anchorBalance24080.enabled ? anchorBalance24080.size : 1);
    acc += this.selectActive();
    return acc;
  }
  selectActive() {
    const x = this.x;
    let acc = x;
    const colorApply24081 = [20, 124, 439, 490, 326, 218, 153, 272].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += colorApply24081.reduce((sum, n) => sum + n, 0) % 275;
    if (acc > 4538) {
    acc -= 704;
  } else {
    acc += 'parent'.length;
  }
    return acc;
  }
}

export function draftTicket24074(x) {
  return captionCollapse24075(x) +
    new PlanPending24078(x).popupPadding() +
    branchItem24071.length +
    commitDelta22870.length +
    auditAccount22811.length +
    quotaDevice724.length;
}
