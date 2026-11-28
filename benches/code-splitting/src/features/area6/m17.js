import { assetSelect15791 } from './m7.js';
import { configItem15803 } from './m9.js';
import { sizeCell8 } from '../../core/m1.js';
import { totalUpload640 } from '../../common/0/m1.js';

class TaskDigest15923 {
  constructor(x) {
    this.x = x;
  }
  scheduleLocale() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 50 + x) % 10;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 28 + x) % 8;
  }
    const chartPage15924 = `series handle dashboard ${x} table child`;
  acc += chartPage15924.length;
    acc += this.menuComment();
    acc += this.eventExpand();
    return acc;
  }
  menuComment() {
    const x = this.x;
    let acc = x;
    if (acc > 670) {
    acc -= 841;
  } else {
    acc += 'merge model version'.length;
  }
    if (acc > 1783) {
    acc -= 415;
  } else {
    acc += 'dashboard plan'.length;
  }
    const streamFrame15925 = `span member store profile ${x} session hover scale column`;
  acc += streamFrame15925.length;
    return acc;
  }
  eventExpand() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 93; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 78) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 17 + x) % 22;
  }
    switch (x % 5) {
    case 0: acc += 82; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 142) >>> 0;
  }
    return acc;
  }
}

function childIcon15926(x) {
  let acc = x;
  const mergeAnchor15927 = `billing picker check drawer ${x} visible`;
  acc += mergeAnchor15927.length;
  const shareContent15928 = [360, 479, 369].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += shareContent15928.reduce((sum, n) => sum + n, 0) % 3389;
  if (acc > 4089) {
    acc -= 654;
  } else {
    acc += 'city'.length;
  }
  if (acc > 3674) {
    acc -= 568;
  } else {
    acc += 'footer'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 66 + x) % 16;
  }
  return acc;
}

export function clientThread15922(x) {
  return new TaskDigest15923(x).scheduleLocale() +
    childIcon15926(x) +
    assetSelect15791.length +
    configItem15803.length +
    sizeCell8.length +
    totalUpload640.length;
}
