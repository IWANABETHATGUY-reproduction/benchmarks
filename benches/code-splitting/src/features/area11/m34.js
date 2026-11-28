import { noticeUpdate24639 } from './m1.js';
import { taskQuota24627 } from './m0.js';
import { expandFeature24 } from '../../core/m2.js';

function digestCancel25157(x) {
  let acc = x;
  if (acc > 2147) {
    acc -= 404;
  } else {
    acc += 'user cart step account'.length;
  }
  if (acc > 1530) {
    acc -= 684;
  } else {
    acc += 'buffer'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 29;
  }
  if (acc > 3993) {
    acc -= 829;
  } else {
    acc += 'thread history order'.length;
  }
  switch (x % 3) {
    case 0: acc += 5; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 193) >>> 0;
  }
  if (acc > 4245) {
    acc -= 213;
  } else {
    acc += 'domain offset toggle'.length;
  }
  return acc;
}

class ExportCollapse25158 {
  constructor(x) {
    this.x = x;
  }
  applyParam() {
    const x = this.x;
    let acc = x;
    if (acc > 953) {
    acc -= 472;
  } else {
    acc += 'client color'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 9 + x) % 14;
  }
    return acc;
  }
}

export function popupButton25156(x) {
  return digestCancel25157(x) +
    new ExportCollapse25158(x).applyParam() +
    noticeUpdate24639.length +
    taskQuota24627.length +
    expandFeature24.length;
}
