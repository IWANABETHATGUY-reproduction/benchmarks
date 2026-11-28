import { clusterOption10409 } from './part2.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { orderIndex8939 } from '../../features/area2/m3.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { shiftShadow8924 } from '../../features/area2/m2.js';
import { auditLimit0 } from '../../core/m0.js';

class PathBlock10425 {
  constructor(x) {
    this.x = x;
  }
  modeDelete() {
    const x = this.x;
    let acc = x;
    const filePixel10426 = [394, 485, 403, 462, 444, 371, 433, 393].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += filePixel10426.reduce((sum, n) => sum + n, 0) % 6244;
    const tooltipScale10427 = `button document ${x} delta footer invoice client`;
  acc += tooltipScale10427.length;
    const issuePoint10428 = (x * 72 + 171) % 210;
  acc += issuePoint10428 > 39 ? issuePoint10428 - 21 : issuePoint10428;
    acc += this.customerBorder();
    acc += this.paymentTemplate();
    return acc;
  }
  customerBorder() {
    const x = this.x;
    let acc = x;
    const hiddenDate10429 = (x * 22 + 784) % 148;
  acc += hiddenDate10429 > 183 ? hiddenDate10429 - 13 : hiddenDate10429;
    switch (x % 3) {
    case 0: acc += 6; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 47) >>> 0;
  }
    const bufferMessage10430 = { title: 'slot cancel quota total locale', share: 'modal', size: 38, enabled: true };
  acc += bufferMessage10430.title.length + (bufferMessage10430.enabled ? bufferMessage10430.size : 5);
    return acc;
  }
  paymentTemplate() {
    const x = this.x;
    let acc = x;
    const detailCommit10431 = [220, 405, 2, 193, 159, 298, 489].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += detailCommit10431.reduce((sum, n) => sum + n, 0) % 6719;
    const amountThread10432 = `version tab ${x} city template`;
  acc += amountThread10432.length;
    const spanTable10433 = (x * 56 + 972) % 157;
  acc += spanTable10433 > 65 ? spanTable10433 - 47 : spanTable10433;
    return acc;
  }
}

function roleTask10434(x) {
  let acc = x;
  const sizeAsset10435 = { title: 'title path series device buffer', rate: 'flag', size: 27, enabled: false };
  acc += sizeAsset10435.title.length + (sizeAsset10435.enabled ? sizeAsset10435.size : 8);
  if (acc > 4720) {
    acc -= 273;
  } else {
    acc += 'close progress cell'.length;
  }
  const anchorPath10436 = new Map([['pointMonth', 65], ['scheduleTarget', 48]]);
  acc += (anchorPath10436.get('pointMonth') ?? 0) + anchorPath10436.size;
  try {
    acc += JSON.parse('{"cart": 670}').total ?? 8;
  } catch {
    acc -= 1;
  }
  const spanHandle10437 = new Map([['pointExpand', 99], ['batchSupport', 16]]);
  acc += (spanHandle10437.get('pointExpand') ?? 0) + spanHandle10437.size;
  const rangeButton10438 = (x * 72 + 378) % 324;
  acc += rangeButton10438 > 178 ? rangeButton10438 - 34 : rangeButton10438;
  for (let i = 0; i < 4; i++) {
    acc += (i * 6 + x) % 12;
  }
  return acc;
}

function deltaDate10439(x) {
  let acc = x;
  const limitDisplay10440 = `owner sort ${x} feature message`;
  acc += limitDisplay10440.length;
  try {
    acc += JSON.parse('{"action": 803}').param ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function scaleTemplate10424(x) {
  return new PathBlock10425(x).modeDelete() +
    roleTask10434(x) +
    deltaDate10439(x) +
    clusterOption10409.length +
    tagStore8868.length +
    orderIndex8939.length +
    displayBound8902.length +
    shiftShadow8924.length +
    auditLimit0.length;
}
