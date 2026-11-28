import { sessionInvoice23892 } from './part1.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { searchNotice22856 } from '../../features/area10/m3.js';

function displayEdge23904(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 69; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 183) >>> 0;
  }
  const rangePage23905 = `region draft preview popup invoice ${x} calendar`;
  acc += rangePage23905.length;
  try {
    acc += JSON.parse('{"button": 706}').query ?? 6;
  } catch {
    acc -= 1;
  }
  const paramPosition23906 = `customer value ${x} active frame payment`;
  acc += paramPosition23906.length;
  try {
    acc += JSON.parse('{"issue": 539}').theme ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 1917) {
    acc -= 988;
  } else {
    acc += 'version policy invoice feature'.length;
  }
  return acc;
}

class PathStyle23907 {
  constructor(x) {
    this.x = x;
  }
  itemDraft() {
    const x = this.x;
    let acc = x;
    const totalAmount23908 = `select row ${x} version theme link support`;
  acc += totalAmount23908.length;
    const bannerMarker23909 = { title: 'dashboard hover', check: 'layout', size: 45, enabled: false };
  acc += bannerMarker23909.title.length + (bannerMarker23909.enabled ? bannerMarker23909.size : 6);
    acc += this.modePath();
    return acc;
  }
  modePath() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 42 + x) % 8;
  }
    const modelExport23910 = new Map([['popupContext', 13], ['handleRole', 36], ['selectCustomer', 25], ['pickerSearch', 71]]);
  acc += (modelExport23910.get('popupContext') ?? 0) + modelExport23910.size;
    return acc;
  }
}

function footerSchedule23911(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"store": 288}').media ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function invoicePreview23903(x) {
  return displayEdge23904(x) +
    new PathStyle23907(x).itemDraft() +
    footerSchedule23911(x) +
    sessionInvoice23892.length +
    auditAccount22811.length +
    searchNotice22856.length;
}
