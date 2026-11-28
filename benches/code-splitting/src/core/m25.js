import { confirmSlot53 } from './m3.js';
import { auditLimit0 } from './m0.js';

class CardDelta412 {
  constructor(x) {
    this.x = x;
  }
  shareConfig() {
    const x = this.x;
    let acc = x;
    if (acc > 2094) {
    acc -= 398;
  } else {
    acc += 'delta'.length;
  }
    const quotaSpan413 = new Map([['tabPlan', 98], ['pixelActive', 14], ['clientTarget', 11], ['teamSession', 28], ['tabBuffer', 57]]);
  acc += (quotaSpan413.get('tabPlan') ?? 0) + quotaSpan413.size;
    const primaryMedia414 = { title: 'bound picker', contact: 'address', size: 35, enabled: false };
  acc += primaryMedia414.title.length + (primaryMedia414.enabled ? primaryMedia414.size : 4);
    if (acc > 4898) {
    acc -= 894;
  } else {
    acc += 'trend source share session'.length;
  }
    const commitTimer415 = { title: 'parent city version delete', offset: 'invoice', size: 33, enabled: true };
  acc += commitTimer415.title.length + (commitTimer415.enabled ? commitTimer415.size : 9);
    return acc;
  }
}

export function amountSize411(x) {
  return new CardDelta412(x).shareConfig() +
    confirmSlot53.length +
    auditLimit0.length;
}
