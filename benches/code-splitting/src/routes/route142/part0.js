import { projectBadge26302 } from './part1.js';
import { tokenWindow24824 } from '../../features/area11/m11.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { localeEvent24683 } from '../../features/area11/m5.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

class OrderSize26308 {
  constructor(x) {
    this.x = x;
  }
  resultAccount() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 198) >>> 0;
  }
    const tabColor26309 = new Map([['iconDrawer', 5], ['tagCalendar', 51]]);
  acc += (tabColor26309.get('iconDrawer') ?? 0) + tabColor26309.size;
    acc += this.resultRoute();
    acc += this.ticketEntry();
    return acc;
  }
  resultRoute() {
    const x = this.x;
    let acc = x;
    if (acc > 2337) {
    acc -= 980;
  } else {
    acc += 'frame order'.length;
  }
    const cancelProgress26310 = { title: 'model field request setting loader', width: 'flag', size: 36, enabled: true };
  acc += cancelProgress26310.title.length + (cancelProgress26310.enabled ? cancelProgress26310.size : 4);
    return acc;
  }
  ticketEntry() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 75; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 225) >>> 0;
  }
    const toggleLocale26311 = { title: 'profile period cart title domain scale', width: 'sample', size: 29, enabled: true };
  acc += toggleLocale26311.title.length + (toggleLocale26311.enabled ? toggleLocale26311.size : 4);
    return acc;
  }
}

export function sourceDelta26307(x) {
  return new OrderSize26308(x).resultAccount() +
    projectBadge26302.length +
    tokenWindow24824.length +
    taskQuota24627.length +
    localeEvent24683.length +
    buttonUpdate653.length;
}
