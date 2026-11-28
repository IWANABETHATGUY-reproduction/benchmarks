import { toggleStep14000 } from './m0.js';
import { sizeTeam14006 } from './m1.js';
import { deviceAction238 } from '../../core/m14.js';
import { cartCategory631 } from '../../common/0/m0.js';

function reportSpan14135(x) {
  let acc = x;
  const captionIcon14136 = [302, 63, 211, 17, 414, 183, 350].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += captionIcon14136.reduce((sum, n) => sum + n, 0) % 3483;
  try {
    acc += JSON.parse('{"plan": 436}').label ?? 8;
  } catch {
    acc -= 1;
  }
  const contentBadge14137 = new Map([['rowCollapse', 44], ['filterUpload', 73], ['badgeAsset', 31]]);
  acc += (contentBadge14137.get('rowCollapse') ?? 0) + contentBadge14137.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 7;
  }
  switch (x % 3) {
    case 0: acc += 59; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 169) >>> 0;
  }
  if (acc > 1032) {
    acc -= 736;
  } else {
    acc += 'buffer export batch'.length;
  }
  return acc;
}

class PathSetting14138 {
  constructor(x) {
    this.x = x;
  }
  timerTitle() {
    const x = this.x;
    let acc = x;
    const badgeCategory14139 = `collapse billing width filter check ${x} file queue`;
  acc += badgeCategory14139.length;
    for (let i = 0; i < 3; i++) {
    acc += (i * 33 + x) % 14;
  }
    const positionCount14140 = new Map([['applyData', 54], ['cityPlan', 70]]);
  acc += (positionCount14140.get('applyData') ?? 0) + positionCount14140.size;
    acc += this.bufferAsset();
    return acc;
  }
  bufferAsset() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 7;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 47 + x) % 10;
  }
    try {
    acc += JSON.parse('{"schedule": 813}').delete ?? 5;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

class TotalItem14141 {
  constructor(x) {
    this.x = x;
  }
  periodSearch() {
    const x = this.x;
    let acc = x;
    const detailLimit14142 = { title: 'token cluster', path: 'issue', size: 21, enabled: false };
  acc += detailLimit14142.title.length + (detailLimit14142.enabled ? detailLimit14142.size : 1);
    acc += this.scopeVersion();
    acc += this.cartDraft();
    return acc;
  }
  scopeVersion() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 20; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 183) >>> 0;
  }
    return acc;
  }
  cartDraft() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"invoice": 207}').drawer ?? 6;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function markerClose14134(x) {
  return reportSpan14135(x) +
    new PathSetting14138(x).timerTitle() +
    new TotalItem14141(x).periodSearch() +
    toggleStep14000.length +
    sizeTeam14006.length +
    deviceAction238.length +
    cartCategory631.length;
}
