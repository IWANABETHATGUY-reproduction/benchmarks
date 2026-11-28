import { detailCommit24644 } from '../../features/area11/m2.js';
import { orderFooter24690 } from '../../features/area11/m6.js';
import { titleCommit2695 } from '../../common/2/m146.js';

class ConfigOffset25562 {
  constructor(x) {
    this.x = x;
  }
  storePadding() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 50; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 243) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 22;
  }
    switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 235) >>> 0;
  }
    const sampleContext25563 = (x * 40 + 954) % 297;
  acc += sampleContext25563 > 130 ? sampleContext25563 - 36 : sampleContext25563;
    switch (x % 5) {
    case 0: acc += 56; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 234) >>> 0;
  }
    try {
    acc += JSON.parse('{"code": 497}').option ?? 4;
  } catch {
    acc -= 1;
  }
    const deltaWorkspace25564 = [166, 292, 207, 313, 162, 499, 252].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += deltaWorkspace25564.reduce((sum, n) => sum + n, 0) % 1938;
    return acc;
  }
}

export function stepSize25561(x) {
  return new ConfigOffset25562(x).storePadding() +
    detailCommit24644.length +
    orderFooter24690.length +
    titleCommit2695.length;
}
