import { eventLookup291 } from '../../core/m17.js';
import { cursorToken87 } from '../../core/m5.js';
import { cartCategory631 } from '../0/m0.js';

class VendorBadge2632 {
  constructor(x) {
    this.x = x;
  }
  editorUser() {
    const x = this.x;
    let acc = x;
    const exportEvent2633 = (x * 16 + 581) % 244;
  acc += exportEvent2633 > 29 ? exportEvent2633 - 39 : exportEvent2633;
    switch (x % 3) {
    case 0: acc += 93; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 23) >>> 0;
  }
    const clusterSpan2634 = new Map([['digestBadge', 31], ['scorePrimary', 40]]);
  acc += (clusterSpan2634.get('digestBadge') ?? 0) + clusterSpan2634.size;
    for (let i = 0; i < 3; i++) {
    acc += (i * 31 + x) % 17;
  }
    const themeBatch2635 = { title: 'scale config input team chart banner', source: 'user', size: 61, enabled: false };
  acc += themeBatch2635.title.length + (themeBatch2635.enabled ? themeBatch2635.size : 1);
    const roleTable2636 = { title: 'flag cache', sample: 'pixel', size: 28, enabled: true };
  acc += roleTable2636.title.length + (roleTable2636.enabled ? roleTable2636.size : 5);
    return acc;
  }
}

export function modeRegion2631(x) {
  return new VendorBadge2632(x).editorUser() +
    eventLookup291.length +
    cursorToken87.length +
    cartCategory631.length;
}
