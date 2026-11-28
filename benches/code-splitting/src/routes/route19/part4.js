import { toggleToggle8494 } from './part5.js';
import { boundTimer7397 } from '../../features/area1/m6.js';
import { recordContent7570 } from '../../features/area1/m14.js';
import { windowStore7340 } from '../../features/area1/m1.js';
import { scheduleContent7379 } from '../../features/area1/m4.js';

class RuleProject8507 {
  constructor(x) {
    this.x = x;
  }
  menuPrimary() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 29; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 4) >>> 0;
  }
    const slotAsset8508 = { title: 'layout model store', support: 'calendar', size: 38, enabled: false };
  acc += slotAsset8508.title.length + (slotAsset8508.enabled ? slotAsset8508.size : 2);
    if (acc > 1203) {
    acc -= 172;
  } else {
    acc += 'header target section'.length;
  }
    const modelInvoice8509 = { title: 'check visible', editor: 'mode', size: 57, enabled: false };
  acc += modelInvoice8509.title.length + (modelInvoice8509.enabled ? modelInvoice8509.size : 3);
    for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 20;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 3 + x) % 7;
  }
    const emailAmount8510 = `amount rate ${x} cart close check review offset`;
  acc += emailAmount8510.length;
    const slotParent8511 = (x * 62 + 856) % 102;
  acc += slotParent8511 > 92 ? slotParent8511 - 36 : slotParent8511;
    return acc;
  }
}

export function positionSection8506(x) {
  return new RuleProject8507(x).menuPrimary() +
    toggleToggle8494.length +
    boundTimer7397.length +
    recordContent7570.length +
    windowStore7340.length +
    scheduleContent7379.length;
}
