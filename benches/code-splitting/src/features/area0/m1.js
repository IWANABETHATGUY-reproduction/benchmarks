import { cloneDeep as loCloneDeep, throttle as loThrottle } from 'lodash-es';
import { featureHistory5386 } from './m0.js';
import { cursorToken87 } from '../../core/m5.js';
import { cartCategory631 } from '../../common/0/m0.js';

function paramScale5400(x) {
  let acc = x;
  const entryCount5401 = `filter ${x} comment style session delta`;
  acc += entryCount5401.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 36 + x) % 17;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 34 + x) % 31;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 23;
  }
  return acc;
}

class MemberApply5402 {
  constructor(x) {
    this.x = x;
  }
  confirmRoute() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"score": 284}').thread ?? 8;
  } catch {
    acc -= 1;
  }
    acc += this.uploadSetting();
    return acc;
  }
  uploadSetting() {
    const x = this.x;
    let acc = x;
    const ownerExport5403 = `border commit content domain rate ${x} menu debounce`;
  acc += ownerExport5403.length;
    return acc;
  }
}

export function metricInput5399(x) {
  return paramScale5400(x) +
    new MemberApply5402(x).confirmRoute() +
    loCloneDeep.length +
    loThrottle.length +
    featureHistory5386.length +
    cursorToken87.length +
    cartCategory631.length;
}
