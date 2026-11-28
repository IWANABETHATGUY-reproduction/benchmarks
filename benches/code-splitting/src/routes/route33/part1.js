import { paymentPoint10472 } from './part2.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { shiftShadow8924 } from '../../features/area2/m2.js';
import { roleBorder8978 } from '../../features/area2/m5.js';

function progressCursor10481(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 59 + x) % 20;
  }
  const timerCaption10482 = { title: 'layout ticket', version: 'title', size: 63, enabled: false };
  acc += timerCaption10482.title.length + (timerCaption10482.enabled ? timerCaption10482.size : 5);
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 23;
  }
  if (acc > 3541) {
    acc -= 210;
  } else {
    acc += 'target pending'.length;
  }
  const modalTotal10483 = (x * 73 + 812) % 453;
  acc += modalTotal10483 > 65 ? modalTotal10483 - 30 : modalTotal10483;
  return acc;
}

function configCaption10484(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 61; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 225) >>> 0;
  }
  try {
    acc += JSON.parse('{"domain": 32}').handle ?? 9;
  } catch {
    acc -= 1;
  }
  const tokenChild10485 = `sheet ${x} calendar`;
  acc += tokenChild10485.length;
  switch (x % 4) {
    case 0: acc += 2; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 246) >>> 0;
  }
  return acc;
}

class InvoiceFooter10486 {
  constructor(x) {
    this.x = x;
  }
  shadowVersion() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 23 + x) % 7;
  }
    acc += this.localePolicy();
    acc += this.countData();
    return acc;
  }
  localePolicy() {
    const x = this.x;
    let acc = x;
    if (acc > 3270) {
    acc -= 59;
  } else {
    acc += 'account collapse label'.length;
  }
    return acc;
  }
  countData() {
    const x = this.x;
    let acc = x;
    const titleVisible10487 = new Map([['selectDate', 55], ['folderTotal', 23], ['codeModel', 82], ['billingPanel', 36], ['borderCalendar', 12]]);
  acc += (titleVisible10487.get('selectDate') ?? 0) + titleVisible10487.size;
    return acc;
  }
}

export function clientBranch10480(x) {
  return progressCursor10481(x) +
    configCaption10484(x) +
    new InvoiceFooter10486(x).shadowVersion() +
    paymentPoint10472.length +
    displayBound8902.length +
    shiftShadow8924.length +
    roleBorder8978.length;
}
