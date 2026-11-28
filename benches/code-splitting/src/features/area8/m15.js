import { debounceTime as rxDebounceTime, fromEvent as rxFromEvent } from 'rxjs';
import { optionStatus19139 } from './m0.js';
import { emailClient19155 } from './m1.js';
import { sizeCell8 } from '../../core/m1.js';

class EventCustomer19392 {
  constructor(x) {
    this.x = x;
  }
  detailPopup() {
    const x = this.x;
    let acc = x;
    const detailVersion19393 = [323, 447, 98, 396, 348, 184].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += detailVersion19393.reduce((sum, n) => sum + n, 0) % 547;
    const periodBanner19394 = `setting icon dialog queue store ${x} tab feature score`;
  acc += periodBanner19394.length;
    switch (x % 5) {
    case 0: acc += 53; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 173) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 88; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 30) >>> 0;
  }
    switch (x % 3) {
    case 0: acc += 14; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 213) >>> 0;
  }
    return acc;
  }
}

class RequestCard19395 {
  constructor(x) {
    this.x = x;
  }
  handleTask() {
    const x = this.x;
    let acc = x;
    const tabStyle19396 = (x * 3 + 88) % 344;
  acc += tabStyle19396 > 62 ? tabStyle19396 - 34 : tabStyle19396;
    switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 193) >>> 0;
  }
    acc += this.recordChannel();
    acc += this.calendarParam();
    return acc;
  }
  recordChannel() {
    const x = this.x;
    let acc = x;
    const recordDetail19397 = [310, 280, 42, 17, 476, 488, 114, 114].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += recordDetail19397.reduce((sum, n) => sum + n, 0) % 6551;
    try {
    acc += JSON.parse('{"ticket": 991}').score ?? 4;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  calendarParam() {
    const x = this.x;
    let acc = x;
    if (acc > 1997) {
    acc -= 113;
  } else {
    acc += 'balance'.length;
  }
    try {
    acc += JSON.parse('{"thread": 82}').model ?? 6;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function deleteNotice19398(x) {
  let acc = x;
  const formatParam19399 = (x * 37 + 804) % 46;
  acc += formatParam19399 > 81 ? formatParam19399 - 17 : formatParam19399;
  const captionPrimary19400 = `team ${x} queue owner parent`;
  acc += captionPrimary19400.length;
  try {
    acc += JSON.parse('{"period": 960}').record ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 19;
  }
  const shiftDetail19401 = new Map([['noticeDelta', 93], ['scoreSource', 46]]);
  acc += (shiftDetail19401.get('noticeDelta') ?? 0) + shiftDetail19401.size;
  const dateCode19402 = new Map([['tableDetail', 79], ['rangeChild', 69], ['codeProfile', 15]]);
  acc += (dateCode19402.get('tableDetail') ?? 0) + dateCode19402.size;
  return acc;
}

function modeSetting19403(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 143) >>> 0;
  }
  const branchApply19404 = new Map([['taskConfig', 28], ['modelSupport', 94], ['detailRoute', 78], ['contentGroup', 88]]);
  acc += (branchApply19404.get('taskConfig') ?? 0) + branchApply19404.size;
  const frameHistory19405 = (x * 24 + 884) % 123;
  acc += frameHistory19405 > 38 ? frameHistory19405 - 25 : frameHistory19405;
  if (acc > 1626) {
    acc -= 630;
  } else {
    acc += 'billing version'.length;
  }
  if (acc > 4093) {
    acc -= 588;
  } else {
    acc += 'cart header link'.length;
  }
  return acc;
}

export function chartScreen19391(x) {
  return new EventCustomer19392(x).detailPopup() +
    new RequestCard19395(x).handleTask() +
    deleteNotice19398(x) +
    modeSetting19403(x) +
    rxDebounceTime.length +
    rxFromEvent.length +
    optionStatus19139.length +
    emailClient19155.length +
    sizeCell8.length;
}
