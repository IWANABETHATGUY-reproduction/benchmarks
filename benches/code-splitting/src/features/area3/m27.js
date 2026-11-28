import { filter as rxFilter, map as rxMap } from 'rxjs';
import { activeCustomer10959 } from './m24.js';
import { confirmSlot53 } from '../../core/m3.js';

class ZoneSize11076 {
  constructor(x) {
    this.x = x;
  }
  routeCount() {
    const x = this.x;
    let acc = x;
    if (acc > 3865) {
    acc -= 93;
  } else {
    acc += 'template row'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 9 + x) % 15;
  }
    const widthFocus11077 = { title: 'view content picker locale owner', balance: 'style', size: 25, enabled: true };
  acc += widthFocus11077.title.length + (widthFocus11077.enabled ? widthFocus11077.size : 2);
    const trendFile11078 = (x * 30 + 14) % 156;
  acc += trendFile11078 > 52 ? trendFile11078 - 46 : trendFile11078;
    switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 43) >>> 0;
  }
    return acc;
  }
}

function orderPicker11079(x) {
  let acc = x;
  if (acc > 4144) {
    acc -= 51;
  } else {
    acc += 'vendor param'.length;
  }
  const toggleActive11080 = { title: 'progress view offset close cart sort', merge: 'close', size: 47, enabled: false };
  acc += toggleActive11080.title.length + (toggleActive11080.enabled ? toggleActive11080.size : 6);
  switch (x % 5) {
    case 0: acc += 4; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 62) >>> 0;
  }
  return acc;
}

export function sessionEditor11075(x) {
  return new ZoneSize11076(x).routeCount() +
    orderPicker11079(x) +
    rxFilter.length +
    rxMap.length +
    activeCustomer10959.length +
    confirmSlot53.length;
}
