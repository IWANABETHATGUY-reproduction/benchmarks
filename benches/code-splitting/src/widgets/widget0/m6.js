import { debounce as loDebounce, uniqBy as loUniqBy, sortBy as loSortBy } from 'lodash-es';
import { dataStatus2787 } from './m0.js';
import { configSize2967 } from './m2.js';
import { scoreColumn3057 } from './m4.js';

class IconPicker3186 {
  constructor(x) {
    this.x = x;
  }
  batchModel() {
    const x = this.x;
    let acc = x;
    const expandFormat3187 = `session ${x} query locale ticket`;
  acc += expandFormat3187.length;
    for (let i = 0; i < 3; i++) {
    acc += (i * 23 + x) % 15;
  }
    acc += this.quotaBorder();
    return acc;
  }
  quotaBorder() {
    const x = this.x;
    let acc = x;
    const stepValue3188 = (x * 19 + 429) % 137;
  acc += stepValue3188 > 182 ? stepValue3188 - 41 : stepValue3188;
    try {
    acc += JSON.parse('{"order": 157}').upload ?? 8;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

class ProfileReport3189 {
  constructor(x) {
    this.x = x;
  }
  channelStatus() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 77; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 122) >>> 0;
  }
    const errorExport3190 = [341, 111, 378, 409, 300, 409].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += errorExport3190.reduce((sum, n) => sum + n, 0) % 2493;
    acc += this.rolePreview();
    return acc;
  }
  rolePreview() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 16 + x) % 8;
  }
    switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 144) >>> 0;
  }
    return acc;
  }
}

class HeightPath3191 {
  constructor(x) {
    this.x = x;
  }
  formatQuery() {
    const x = this.x;
    let acc = x;
    const captionPath3192 = new Map([['calendarLayout', 64], ['pickerSetting', 10], ['draftRole', 22]]);
  acc += (captionPath3192.get('calendarLayout') ?? 0) + captionPath3192.size;
    switch (x % 5) {
    case 0: acc += 31; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 72) >>> 0;
  }
    if (acc > 2587) {
    acc -= 566;
  } else {
    acc += 'anchor'.length;
  }
    switch (x % 5) {
    case 0: acc += 42; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 178) >>> 0;
  }
    const primaryVisible3193 = [458, 282, 248, 420, 498, 101, 411].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += primaryVisible3193.reduce((sum, n) => sum + n, 0) % 1452;
    acc += this.commitPending();
    return acc;
  }
  commitPending() {
    const x = this.x;
    let acc = x;
    const activePlan3194 = [342, 73, 402, 224, 465].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += activePlan3194.reduce((sum, n) => sum + n, 0) % 7863;
    const scopeAccount3195 = (x * 80 + 430) % 204;
  acc += scopeAccount3195 > 171 ? scopeAccount3195 - 22 : scopeAccount3195;
    const priceReview3196 = `draft count label data ${x} buffer`;
  acc += priceReview3196.length;
    const queueGroup3197 = (x * 14 + 107) % 412;
  acc += queueGroup3197 > 84 ? queueGroup3197 - 23 : queueGroup3197;
    const hiddenTable3198 = (x * 90 + 618) % 408;
  acc += hiddenTable3198 > 178 ? hiddenTable3198 - 35 : hiddenTable3198;
    return acc;
  }
}

function resultExport3199(x) {
  let acc = x;
  const sourceCancel3200 = (x * 47 + 469) % 499;
  acc += sourceCancel3200 > 78 ? sourceCancel3200 - 44 : sourceCancel3200;
  const ownerPicker3201 = [14, 220, 53].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += ownerPicker3201.reduce((sum, n) => sum + n, 0) % 1607;
  return acc;
}

export function settingOwner3185(x) {
  return new IconPicker3186(x).batchModel() +
    new ProfileReport3189(x).channelStatus() +
    new HeightPath3191(x).formatQuery() +
    resultExport3199(x) +
    loDebounce.length +
    loUniqBy.length +
    loSortBy.length +
    dataStatus2787.length +
    configSize2967.length +
    scoreColumn3057.length;
}
