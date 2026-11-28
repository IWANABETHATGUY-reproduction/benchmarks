import { offsetIndex25210 } from './part6.js';
import { resultPayment24656 } from '../../features/area11/m4.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { tableTrack24831 } from '../../features/area11/m12.js';
import { detailCommit24644 } from '../../features/area11/m2.js';
import { amountItem1060 } from '../../common/0/m32.js';

class MarginContact25229 {
  constructor(x) {
    this.x = x;
  }
  threadHeader() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 92; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 41) >>> 0;
  }
    const metricPayment25230 = (x * 31 + 474) % 302;
  acc += metricPayment25230 > 178 ? metricPayment25230 - 50 : metricPayment25230;
    acc += this.tabToken();
    acc += this.draftFormat();
    return acc;
  }
  tabToken() {
    const x = this.x;
    let acc = x;
    const entryLink25231 = { title: 'image debounce item scale limit tooltip', param: 'caption', size: 51, enabled: true };
  acc += entryLink25231.title.length + (entryLink25231.enabled ? entryLink25231.size : 8);
    const flagDraft25232 = `invoice city event ${x} invoice draft title bound ticket`;
  acc += flagDraft25232.length;
    return acc;
  }
  draftFormat() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 31; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 167) >>> 0;
  }
    const editorDocument25233 = new Map([['pickerOrder', 76], ['deltaMarker', 80]]);
  acc += (editorDocument25233.get('pickerOrder') ?? 0) + editorDocument25233.size;
    return acc;
  }
}

function styleTag25234(x) {
  let acc = x;
  if (acc > 354) {
    acc -= 850;
  } else {
    acc += 'feature support date'.length;
  }
  switch (x % 4) {
    case 0: acc += 14; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 245) >>> 0;
  }
  return acc;
}

export function pointBatch25228(x) {
  return new MarginContact25229(x).threadHeader() +
    styleTag25234(x) +
    offsetIndex25210.length +
    resultPayment24656.length +
    taskQuota24627.length +
    tableTrack24831.length +
    detailCommit24644.length +
    amountItem1060.length;
}
