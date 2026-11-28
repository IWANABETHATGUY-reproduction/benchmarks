import { localeFilter11714 } from './part2.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { balanceRole10835 } from '../../features/area3/m16.js';
import { drawerAction10672 } from '../../features/area3/m5.js';

class ConfirmDetail11745 {
  constructor(x) {
    this.x = x;
  }
  eventExpand() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"result": 111}').child ?? 2;
  } catch {
    acc -= 1;
  }
    if (acc > 1447) {
    acc -= 378;
  } else {
    acc += 'branch limit'.length;
  }
    const historyAsset11746 = { title: 'workspace period banner schedule', config: 'lookup', size: 59, enabled: false };
  acc += historyAsset11746.title.length + (historyAsset11746.enabled ? historyAsset11746.size : 5);
    switch (x % 3) {
    case 0: acc += 97; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 121) >>> 0;
  }
    try {
    acc += JSON.parse('{"support": 478}').format ?? 6;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function ownerScope11747(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 39 + x) % 8;
  }
  return acc;
}

export function dateData11744(x) {
  return new ConfirmDetail11745(x).eventExpand() +
    ownerScope11747(x) +
    localeFilter11714.length +
    sessionVersion10581.length +
    balanceRole10835.length +
    drawerAction10672.length;
}
