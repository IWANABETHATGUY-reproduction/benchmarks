import { messagePending29551 } from './part2.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { rangePolicy28427 } from '../../features/area13/m9.js';
import { optionThread364 } from '../../core/m21.js';

class LocaleTab29575 {
  constructor(x) {
    this.x = x;
  }
  deleteField() {
    const x = this.x;
    let acc = x;
    const commitLimit29576 = [236, 320, 399, 120, 157, 177, 252, 141].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += commitLimit29576.reduce((sum, n) => sum + n, 0) % 2547;
    const rowItem29577 = { title: 'loader handle parent', lookup: 'report', size: 43, enabled: true };
  acc += rowItem29577.title.length + (rowItem29577.enabled ? rowItem29577.size : 4);
    switch (x % 4) {
    case 0: acc += 31; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 118) >>> 0;
  }
    acc += this.columnCluster();
    return acc;
  }
  columnCluster() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"balance": 659}').record ?? 1;
  } catch {
    acc -= 1;
  }
    const deviceShadow29578 = (x * 66 + 148) % 428;
  acc += deviceShadow29578 > 56 ? deviceShadow29578 - 29 : deviceShadow29578;
    const queryView29579 = (x * 10 + 56) % 441;
  acc += queryView29579 > 108 ? queryView29579 - 50 : queryView29579;
    return acc;
  }
}

function tooltipTarget29580(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 12) >>> 0;
  }
  const quotaRecord29581 = [351, 404, 10, 298, 362, 316].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += quotaRecord29581.reduce((sum, n) => sum + n, 0) % 5105;
  for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 12;
  }
  const expandExpand29582 = { title: 'block price issue hidden policy row', footer: 'client', size: 30, enabled: false };
  acc += expandExpand29582.title.length + (expandExpand29582.enabled ? expandExpand29582.size : 4);
  const modalRole29583 = { title: 'expand height title content', limit: 'ticket', size: 11, enabled: true };
  acc += modalRole29583.title.length + (modalRole29583.enabled ? modalRole29583.size : 6);
  switch (x % 5) {
    case 0: acc += 80; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 21) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 54 + x) % 12;
  }
  try {
    acc += JSON.parse('{"badge": 83}').window ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function windowSample29574(x) {
  return new LocaleTab29575(x).deleteField() +
    tooltipTarget29580(x) +
    messagePending29551.length +
    boundDocument28260.length +
    rangePolicy28427.length +
    optionThread364.length;
}
