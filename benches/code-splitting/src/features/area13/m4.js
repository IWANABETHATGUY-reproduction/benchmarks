import { map as rxMap } from 'rxjs';
import { pointQuery28298 } from './m1.js';
import { boundDocument28260 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';
import { rateDashboard1174 } from '../../common/0/m41.js';

class DetailUpdate28341 {
  constructor(x) {
    this.x = x;
  }
  rateLink() {
    const x = this.x;
    let acc = x;
    const headerButton28342 = { title: 'tab caption user contact amount', branch: 'pending', size: 55, enabled: false };
  acc += headerButton28342.title.length + (headerButton28342.enabled ? headerButton28342.size : 2);
    for (let i = 0; i < 3; i++) {
    acc += (i * 28 + x) % 26;
  }
    const footerMember28343 = { title: 'tab request', option: 'group', size: 57, enabled: false };
  acc += footerMember28343.title.length + (footerMember28343.enabled ? footerMember28343.size : 4);
    const windowHidden28344 = { title: 'modal thread path option header zone', view: 'height', size: 4, enabled: false };
  acc += windowHidden28344.title.length + (windowHidden28344.enabled ? windowHidden28344.size : 4);
    acc += this.bufferTag();
    return acc;
  }
  bufferTag() {
    const x = this.x;
    let acc = x;
    const targetSession28345 = new Map([['captionRecord', 85], ['storeCode', 81], ['settingQuota', 56]]);
  acc += (targetSession28345.get('captionRecord') ?? 0) + targetSession28345.size;
    for (let i = 0; i < 4; i++) {
    acc += (i * 6 + x) % 26;
  }
    if (acc > 4748) {
    acc -= 147;
  } else {
    acc += 'tab thread window'.length;
  }
    try {
    acc += JSON.parse('{"format": 445}').sort ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

class DataCalendar28346 {
  constructor(x) {
    this.x = x;
  }
  cellClient() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"zone": 421}').customer ?? 2;
  } catch {
    acc -= 1;
  }
    const fieldTeam28347 = `role email ${x} cart token metric anchor domain`;
  acc += fieldTeam28347.length;
    try {
    acc += JSON.parse('{"chart": 361}').customer ?? 2;
  } catch {
    acc -= 1;
  }
    const queueTab28348 = [33, 453, 464, 381, 438, 49].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += queueTab28348.reduce((sum, n) => sum + n, 0) % 721;
    const markerVendor28349 = `contact ${x} workspace`;
  acc += markerVendor28349.length;
    return acc;
  }
}

export function fieldAmount28340(x) {
  return new DetailUpdate28341(x).rateLink() +
    new DataCalendar28346(x).cellClient() +
    rxMap.length +
    pointQuery28298.length +
    boundDocument28260.length +
    sizeCell8.length +
    rateDashboard1174.length;
}
