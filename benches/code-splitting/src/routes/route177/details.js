import { anchorZone29912 } from '../../features/area14/m2.js';
import { accountMetric29926 } from '../../features/area14/m3.js';
import { slotPreview29969 } from '../../features/area14/m7.js';

class PickerStream31411 {
  constructor(x) {
    this.x = x;
  }
  cursorChannel() {
    const x = this.x;
    let acc = x;
    if (acc > 1589) {
    acc -= 248;
  } else {
    acc += 'error chart'.length;
  }
    const tabFooter31412 = [194, 368, 55, 42].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += tabFooter31412.reduce((sum, n) => sum + n, 0) % 5686;
    try {
    acc += JSON.parse('{"point": 47}').pending ?? 7;
  } catch {
    acc -= 1;
  }
    const mergeOwner31413 = { title: 'scale action history', primary: 'review', size: 15, enabled: false };
  acc += mergeOwner31413.title.length + (mergeOwner31413.enabled ? mergeOwner31413.size : 1);
    acc += this.metricMonth();
    return acc;
  }
  metricMonth() {
    const x = this.x;
    let acc = x;
    if (acc > 1091) {
    acc -= 637;
  } else {
    acc += 'channel'.length;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 28;
  }
    switch (x % 3) {
    case 0: acc += 5; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 103) >>> 0;
  }
    try {
    acc += JSON.parse('{"context": 528}').sheet ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

class PopupDelta31414 {
  constructor(x) {
    this.x = x;
  }
  folderContact() {
    const x = this.x;
    let acc = x;
    const footerDialog31415 = new Map([['batchWorkspace', 64], ['flagColor', 35], ['contextShift', 37]]);
  acc += (footerDialog31415.get('batchWorkspace') ?? 0) + footerDialog31415.size;
    const teamFocus31416 = (x * 20 + 63) % 307;
  acc += teamFocus31416 > 147 ? teamFocus31416 - 45 : teamFocus31416;
    const toggleSize31417 = (x * 10 + 79) % 272;
  acc += toggleSize31417 > 163 ? toggleSize31417 - 41 : toggleSize31417;
    return acc;
  }
}

export function lookupContent31410(x) {
  return new PickerStream31411(x).cursorChannel() +
    new PopupDelta31414(x).folderContact() +
    anchorZone29912.length +
    accountMetric29926.length +
    slotPreview29969.length;
}
