import { displayTask12530 } from './m10.js';
import { tabStream12484 } from './m8.js';
import { layoutMargin119 } from '../../core/m7.js';
import { totalUpload640 } from '../../common/0/m1.js';

function edgeApply12986(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"size": 255}').option ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"audit": 280}').feature ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 13 + x) % 22;
  }
  switch (x % 5) {
    case 0: acc += 87; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 159) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 18;
  }
  const rowOffset12987 = (x * 64 + 120) % 245;
  acc += rowOffset12987 > 156 ? rowOffset12987 - 31 : rowOffset12987;
  const heightClient12988 = [372, 103, 201, 136, 419, 56, 23, 416].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += heightClient12988.reduce((sum, n) => sum + n, 0) % 8260;
  for (let i = 0; i < 3; i++) {
    acc += (i * 36 + x) % 9;
  }
  const settingCell12989 = `badge schedule ${x} delete`;
  acc += settingCell12989.length;
  return acc;
}

class CursorDate12990 {
  constructor(x) {
    this.x = x;
  }
  ownerItem() {
    const x = this.x;
    let acc = x;
    const cellAsset12991 = (x * 6 + 799) % 446;
  acc += cellAsset12991 > 150 ? cellAsset12991 - 24 : cellAsset12991;
    acc += this.documentSelect();
    acc += this.historyCluster();
    return acc;
  }
  documentSelect() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 46; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 230) >>> 0;
  }
    return acc;
  }
  historyCluster() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 53; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 186) >>> 0;
  }
    return acc;
  }
}

export function edgeSection12985(x) {
  return edgeApply12986(x) +
    new CursorDate12990(x).ownerItem() +
    displayTask12530.length +
    tabStream12484.length +
    layoutMargin119.length +
    totalUpload640.length;
}
