import { paramMenu19386 } from './m14.js';
import { optionEdge69 } from '../../core/m4.js';

class CalendarModel19424 {
  constructor(x) {
    this.x = x;
  }
  labelScale() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"link": 632}').document ?? 9;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 17;
  }
    switch (x % 5) {
    case 0: acc += 78; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 66) >>> 0;
  }
    acc += this.pageTicket();
    return acc;
  }
  pageTicket() {
    const x = this.x;
    let acc = x;
    const hoverIcon19425 = `handle size schedule image scope ${x} dashboard cell`;
  acc += hoverIcon19425.length;
    try {
    acc += JSON.parse('{"caption": 521}').digest ?? 4;
  } catch {
    acc -= 1;
  }
    const summaryCart19426 = new Map([['featureSchedule', 12], ['commitStyle', 50], ['cacheOffset', 90], ['filterZone', 63]]);
  acc += (summaryCart19426.get('featureSchedule') ?? 0) + summaryCart19426.size;
    return acc;
  }
}

function codeEmail19427(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 13;
  }
  const layoutNumber19428 = `bound badge input timer series ${x} editor code date stream progress`;
  acc += layoutNumber19428.length;
  const buttonFolder19429 = new Map([['blockButton', 14], ['vendorCustomer', 27], ['auditPicker', 72], ['orderData', 88]]);
  acc += (buttonFolder19429.get('blockButton') ?? 0) + buttonFolder19429.size;
  switch (x % 5) {
    case 0: acc += 73; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 150) >>> 0;
  }
  return acc;
}

export function contextBatch19423(x) {
  return new CalendarModel19424(x).labelScale() +
    codeEmail19427(x) +
    paramMenu19386.length +
    optionEdge69.length;
}
