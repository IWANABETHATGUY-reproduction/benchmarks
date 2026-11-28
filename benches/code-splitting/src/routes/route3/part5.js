import { progressSort6320 } from './part6.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { seriesRange5609 } from '../../features/area0/m16.js';
import { domainCustomer819 } from '../../common/0/m15.js';
import { layoutMargin119 } from '../../core/m7.js';

class AddressRate6333 {
  constructor(x) {
    this.x = x;
  }
  expandWidth() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 54; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 29) >>> 0;
  }
    const markerMenu6334 = (x * 53 + 541) % 310;
  acc += markerMenu6334 > 165 ? markerMenu6334 - 35 : markerMenu6334;
    for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 14;
  }
    switch (x % 5) {
    case 0: acc += 62; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 192) >>> 0;
  }
    return acc;
  }
}

class LayoutBorder6335 {
  constructor(x) {
    this.x = x;
  }
  amountMerge() {
    const x = this.x;
    let acc = x;
    const drawerRegion6336 = (x * 70 + 573) % 280;
  acc += drawerRegion6336 > 147 ? drawerRegion6336 - 30 : drawerRegion6336;
    acc += this.dateFormat();
    return acc;
  }
  dateFormat() {
    const x = this.x;
    let acc = x;
    const hiddenScope6337 = [489, 72, 388].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += hiddenScope6337.reduce((sum, n) => sum + n, 0) % 3983;
    return acc;
  }
}

export function countRegion6332(x) {
  return new AddressRate6333(x).expandWidth() +
    new LayoutBorder6335(x).amountMerge() +
    progressSort6320.length +
    metricInput5399.length +
    seriesRange5609.length +
    domainCustomer819.length +
    layoutMargin119.length;
}
