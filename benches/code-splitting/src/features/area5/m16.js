import { previewDocument14199 } from './m14.js';
import { countComment139 } from '../../core/m9.js';

function optionSchedule14219(x) {
  let acc = x;
  const themeFrame14220 = new Map([['flagIndex', 18], ['groupFile', 71], ['slotAudit', 22]]);
  acc += (themeFrame14220.get('flagIndex') ?? 0) + themeFrame14220.size;
  try {
    acc += JSON.parse('{"range": 436}').width ?? 3;
  } catch {
    acc -= 1;
  }
  const shiftIndex14221 = new Map([['applyLookup', 71], ['branchReview', 40]]);
  acc += (shiftIndex14221.get('applyLookup') ?? 0) + shiftIndex14221.size;
  try {
    acc += JSON.parse('{"profile": 446}').title ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 35; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 103) >>> 0;
  }
  const marginSelect14222 = (x * 36 + 867) % 129;
  acc += marginSelect14222 > 185 ? marginSelect14222 - 9 : marginSelect14222;
  if (acc > 4348) {
    acc -= 253;
  } else {
    acc += 'display task debounce handle'.length;
  }
  const addressEntry14223 = new Map([['userImage', 73], ['focusRule', 51]]);
  acc += (addressEntry14223.get('userImage') ?? 0) + addressEntry14223.size;
  if (acc > 1695) {
    acc -= 407;
  } else {
    acc += 'asset'.length;
  }
  return acc;
}

class BadgeSetting14224 {
  constructor(x) {
    this.x = x;
  }
  formatLayout() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 57; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 248) >>> 0;
  }
    if (acc > 3391) {
    acc -= 477;
  } else {
    acc += 'item'.length;
  }
    acc += this.localeCancel();
    return acc;
  }
  localeCancel() {
    const x = this.x;
    let acc = x;
    const heightComment14225 = { title: 'mode plan customer block', result: 'amount', size: 25, enabled: false };
  acc += heightComment14225.title.length + (heightComment14225.enabled ? heightComment14225.size : 6);
    const actionCode14226 = { title: 'payment card pending amount cache footer', tag: 'chart', size: 10, enabled: true };
  acc += actionCode14226.title.length + (actionCode14226.enabled ? actionCode14226.size : 5);
    return acc;
  }
}

export function colorEntry14218(x) {
  return optionSchedule14219(x) +
    new BadgeSetting14224(x).formatLayout() +
    previewDocument14199.length +
    countComment139.length;
}
