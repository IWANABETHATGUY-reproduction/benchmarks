import { drawerHover10029 } from './part0.js';
import { confirmSlot53 } from '../../core/m3.js';
import { sizeCell8 } from '../../core/m1.js';

class TitleSchedule10045 {
  constructor(x) {
    this.x = x;
  }
  imageLimit() {
    const x = this.x;
    let acc = x;
    const dashboardCategory10046 = new Map([['workspaceFlag', 51], ['dashboardShare', 91], ['modelFrame', 5]]);
  acc += (dashboardCategory10046.get('workspaceFlag') ?? 0) + dashboardCategory10046.size;
    switch (x % 4) {
    case 0: acc += 76; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 233) >>> 0;
  }
    acc += this.auditItem();
    return acc;
  }
  auditItem() {
    const x = this.x;
    let acc = x;
    const planModel10047 = [248, 71, 418, 445].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += planModel10047.reduce((sum, n) => sum + n, 0) % 3624;
    for (let i = 0; i < 2; i++) {
    acc += (i * 69 + x) % 9;
  }
    return acc;
  }
}

export function editorSearch10044(x) {
  return new TitleSchedule10045(x).imageLimit() +
    drawerHover10029.length +
    confirmSlot53.length +
    sizeCell8.length;
}

export default function render(x) {
  return editorSearch10044(x);
}
