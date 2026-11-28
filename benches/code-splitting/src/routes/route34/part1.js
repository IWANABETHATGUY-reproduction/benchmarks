import { searchRule10510 } from './part2.js';
import { balanceError9128 } from '../../features/area2/m9.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { shiftShadow8924 } from '../../features/area2/m2.js';
import { bannerSeries8970 } from '../../features/area2/m4.js';
import { cartCategory631 } from '../../common/0/m0.js';

class ModalHistory10518 {
  constructor(x) {
    this.x = x;
  }
  planCaption() {
    const x = this.x;
    let acc = x;
    const flagStore10519 = { title: 'notice detail scope', digest: 'visible', size: 54, enabled: true };
  acc += flagStore10519.title.length + (flagStore10519.enabled ? flagStore10519.size : 5);
    const deviceAccount10520 = (x * 83 + 439) % 81;
  acc += deviceAccount10520 > 17 ? deviceAccount10520 - 25 : deviceAccount10520;
    acc += this.editorAudit();
    acc += this.paymentModel();
    return acc;
  }
  editorAudit() {
    const x = this.x;
    let acc = x;
    const visibleDetail10521 = new Map([['pickerField', 2], ['boundDelta', 23], ['queueReport', 52]]);
  acc += (visibleDetail10521.get('pickerField') ?? 0) + visibleDetail10521.size;
    const planCollapse10522 = (x * 53 + 55) % 285;
  acc += planCollapse10522 > 78 ? planCollapse10522 - 9 : planCollapse10522;
    return acc;
  }
  paymentModel() {
    const x = this.x;
    let acc = x;
    if (acc > 4959) {
    acc -= 65;
  } else {
    acc += 'rate event'.length;
  }
    const toggleCustomer10523 = new Map([['panelDelete', 8], ['listWindow', 54]]);
  acc += (toggleCustomer10523.get('panelDelete') ?? 0) + toggleCustomer10523.size;
    return acc;
  }
}

export function monthPreview10517(x) {
  return new ModalHistory10518(x).planCaption() +
    searchRule10510.length +
    balanceError9128.length +
    tagStore8868.length +
    shiftShadow8924.length +
    bannerSeries8970.length +
    cartCategory631.length;
}
