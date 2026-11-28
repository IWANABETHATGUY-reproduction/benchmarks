import { pixelColor17022 } from './part3.js';
import { sampleDrawer16016 } from '../../features/area6/m24.js';
import { pageSelect15850 } from '../../features/area6/m13.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { sizeCell8 } from '../../core/m1.js';

class ItemSheet17036 {
  constructor(x) {
    this.x = x;
  }
  viewLink() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 72 + x) % 8;
  }
    switch (x % 3) {
    case 0: acc += 9; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 210) >>> 0;
  }
    const loaderDocument17037 = new Map([['errorNumber', 4], ['projectBranch', 41], ['requestWidth', 51], ['accountSample', 77], ['supportDelta', 2]]);
  acc += (loaderDocument17037.get('errorNumber') ?? 0) + loaderDocument17037.size;
    return acc;
  }
}

class RuleSelect17038 {
  constructor(x) {
    this.x = x;
  }
  queryPlan() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 83; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 156) >>> 0;
  }
    const slotScale17039 = [363, 335, 204, 500, 150, 477, 330].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += slotScale17039.reduce((sum, n) => sum + n, 0) % 4554;
    acc += this.confirmOffset();
    return acc;
  }
  confirmOffset() {
    const x = this.x;
    let acc = x;
    const titleFocus17040 = [399, 156, 139, 339, 408].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += titleFocus17040.reduce((sum, n) => sum + n, 0) % 8250;
    switch (x % 3) {
    case 0: acc += 15; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 177) >>> 0;
  }
    return acc;
  }
}

function queueFile17041(x) {
  let acc = x;
  if (acc > 1879) {
    acc -= 150;
  } else {
    acc += 'city'.length;
  }
  const applyList17042 = (x * 26 + 168) % 77;
  acc += applyList17042 > 121 ? applyList17042 - 4 : applyList17042;
  const uploadResult17043 = new Map([['boundClose', 67], ['debouncePanel', 72], ['configLimit', 62]]);
  acc += (uploadResult17043.get('boundClose') ?? 0) + uploadResult17043.size;
  return acc;
}

export function selectPadding17035(x) {
  return new ItemSheet17036(x).viewLink() +
    new RuleSelect17038(x).queryPlan() +
    queueFile17041(x) +
    pixelColor17022.length +
    sampleDrawer16016.length +
    pageSelect15850.length +
    noticeStatus15708.length +
    sizeCell8.length;
}
