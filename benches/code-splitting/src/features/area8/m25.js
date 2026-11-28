import { displayThread19180 } from './m2.js';
import { groupQuota19479 } from './m21.js';
import { priceIndex304 } from '../../core/m18.js';

class OptionTotal19599 {
  constructor(x) {
    this.x = x;
  }
  fileFrame() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 28 + x) % 13;
  }
    acc += this.eventPeriod();
    acc += this.policyCursor();
    return acc;
  }
  eventPeriod() {
    const x = this.x;
    let acc = x;
    const expandMargin19600 = (x * 86 + 441) % 192;
  acc += expandMargin19600 > 173 ? expandMargin19600 - 37 : expandMargin19600;
    return acc;
  }
  policyCursor() {
    const x = this.x;
    let acc = x;
    const chartProject19601 = new Map([['projectLimit', 76], ['contentMember', 29]]);
  acc += (chartProject19601.get('projectLimit') ?? 0) + chartProject19601.size;
    return acc;
  }
}

export function documentStep19598(x) {
  return new OptionTotal19599(x).fileFrame() +
    displayThread19180.length +
    groupQuota19479.length +
    priceIndex304.length;
}
