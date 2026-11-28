import { cellSchedule22327 } from './part5.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { toggleTarget21432 } from '../../features/area9/m13.js';
import { calendarTrack1047 } from '../../common/0/m31.js';

class ImageButton22338 {
  constructor(x) {
    this.x = x;
  }
  primaryData() {
    const x = this.x;
    let acc = x;
    const requestView22339 = `footer locale customer period ${x} picker search focus member`;
  acc += requestView22339.length;
    for (let i = 0; i < 3; i++) {
    acc += (i * 67 + x) % 13;
  }
    const templateOwner22340 = new Map([['layoutScale', 52], ['primaryFormat', 30], ['statusTimer', 82]]);
  acc += (templateOwner22340.get('layoutScale') ?? 0) + templateOwner22340.size;
    switch (x % 3) {
    case 0: acc += 70; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 90) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 4; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 21) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 16 + x) % 20;
  }
    return acc;
  }
}

export function shadowFeature22337(x) {
  return new ImageButton22338(x).primaryData() +
    cellSchedule22327.length +
    domainBadge21248.length +
    toggleTarget21432.length +
    calendarTrack1047.length;
}
