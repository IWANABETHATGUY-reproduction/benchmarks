import { fileSummary15624 } from './part1.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { cartPlan14392 } from '../../features/area5/m29.js';
import { sampleCount14143 } from '../../features/area5/m9.js';
import { mediaPayment1125 } from '../../common/0/m38.js';

class SpanContext15637 {
  constructor(x) {
    this.x = x;
  }
  detailCache() {
    const x = this.x;
    let acc = x;
    const previewTeam15638 = new Map([['boundRecord', 55], ['themeTooltip', 95], ['invoiceShare', 50], ['sheetRegion', 6], ['dashboardBanner', 77]]);
  acc += (previewTeam15638.get('boundRecord') ?? 0) + previewTeam15638.size;
    if (acc > 3376) {
    acc -= 751;
  } else {
    acc += 'amount team comment'.length;
  }
    acc += this.optionVendor();
    acc += this.visibleSection();
    return acc;
  }
  optionVendor() {
    const x = this.x;
    let acc = x;
    const tagOrder15639 = { title: 'cursor tab contact step', support: 'padding', size: 16, enabled: false };
  acc += tagOrder15639.title.length + (tagOrder15639.enabled ? tagOrder15639.size : 4);
    const markerStatus15640 = (x * 51 + 846) % 337;
  acc += markerStatus15640 > 78 ? markerStatus15640 - 40 : markerStatus15640;
    return acc;
  }
  visibleSection() {
    const x = this.x;
    let acc = x;
    const profileShift15641 = (x * 52 + 76) % 233;
  acc += profileShift15641 > 172 ? profileShift15641 - 5 : profileShift15641;
    try {
    acc += JSON.parse('{"error": 267}').version ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function pointBuffer15642(x) {
  let acc = x;
  const primaryTimer15643 = `image plan ${x} notice contact`;
  acc += primaryTimer15643.length;
  try {
    acc += JSON.parse('{"popup": 809}').item ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 1736) {
    acc -= 805;
  } else {
    acc += 'rule field address address'.length;
  }
  const roleTheme15644 = new Map([['teamSize', 63], ['limitCollapse', 65], ['cacheCell', 3], ['colorError', 11], ['periodFeature', 66]]);
  acc += (roleTheme15644.get('teamSize') ?? 0) + roleTheme15644.size;
  const flagRule15645 = [156, 403, 388, 433, 102].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += flagRule15645.reduce((sum, n) => sum + n, 0) % 3784;
  const focusPayment15646 = [259, 458, 484, 169, 470, 153, 302].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += focusPayment15646.reduce((sum, n) => sum + n, 0) % 9170;
  return acc;
}

function customerActive15647(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"footer": 412}').check ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 32 + x) % 24;
  }
  try {
    acc += JSON.parse('{"status": 550}').preview ?? 6;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 22;
  }
  switch (x % 5) {
    case 0: acc += 9; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  return acc;
}

function parentCustomer15648(x) {
  let acc = x;
  const statusSeries15649 = `edge ${x} message border step`;
  acc += statusSeries15649.length;
  try {
    acc += JSON.parse('{"popup": 257}').step ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function imageRoute15636(x) {
  return new SpanContext15637(x).detailCache() +
    pointBuffer15642(x) +
    customerActive15647(x) +
    parentCustomer15648(x) +
    fileSummary15624.length +
    toggleStep14000.length +
    cartPlan14392.length +
    sampleCount14143.length +
    mediaPayment1125.length;
}
