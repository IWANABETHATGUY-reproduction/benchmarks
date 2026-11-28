import { progressImage12270 } from './part4.js';
import { contextDrawer10730 } from '../../features/area3/m7.js';
import { collapseFocus10846 } from '../../features/area3/m17.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';

class RuleMarker12325 {
  constructor(x) {
    this.x = x;
  }
  batchClose() {
    const x = this.x;
    let acc = x;
    const zoneWindow12326 = (x * 84 + 196) % 465;
  acc += zoneWindow12326 > 112 ? zoneWindow12326 - 39 : zoneWindow12326;
    switch (x % 3) {
    case 0: acc += 6; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 130) >>> 0;
  }
    if (acc > 3666) {
    acc -= 956;
  } else {
    acc += 'file primary marker'.length;
  }
    try {
    acc += JSON.parse('{"header": 349}').screen ?? 4;
  } catch {
    acc -= 1;
  }
    acc += this.contactCart();
    return acc;
  }
  contactCart() {
    const x = this.x;
    let acc = x;
    const accountSearch12327 = (x * 10 + 662) % 34;
  acc += accountSearch12327 > 32 ? accountSearch12327 - 17 : accountSearch12327;
    switch (x % 4) {
    case 0: acc += 61; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 92) >>> 0;
  }
    const scaleTotal12328 = `select task history ${x} picker file`;
  acc += scaleTotal12328.length;
    try {
    acc += JSON.parse('{"point": 889}').record ?? 1;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function sourcePixel12324(x) {
  return new RuleMarker12325(x).batchClose() +
    progressImage12270.length +
    contextDrawer10730.length +
    collapseFocus10846.length +
    confirmBatch10578.length +
    totalUpload640.length;
}
