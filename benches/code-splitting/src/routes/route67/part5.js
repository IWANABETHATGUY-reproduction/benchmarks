import { previewRecord15198 } from './part6.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { columnDomain14210 } from '../../features/area5/m15.js';
import { confirmMetric14175 } from '../../features/area5/m12.js';
import { totalUpload640 } from '../../common/0/m1.js';

function commentEvent15246(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"branch": 862}').review ?? 3;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"theme": 626}').toggle ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 9 + x) % 16;
  }
  return acc;
}

class FilterCount15247 {
  constructor(x) {
    this.x = x;
  }
  assetCursor() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 161) >>> 0;
  }
    switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 56) >>> 0;
  }
    acc += this.layoutPayment();
    return acc;
  }
  layoutPayment() {
    const x = this.x;
    let acc = x;
    const digestBound15248 = (x * 82 + 83) % 269;
  acc += digestBound15248 > 126 ? digestBound15248 - 4 : digestBound15248;
    const linkPopup15249 = [446, 274, 332, 146, 484].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += linkPopup15249.reduce((sum, n) => sum + n, 0) % 7612;
    return acc;
  }
}

class SectionBranch15250 {
  constructor(x) {
    this.x = x;
  }
  cacheCluster() {
    const x = this.x;
    let acc = x;
    const layoutContent15251 = { title: 'select edge expand limit', layout: 'vendor', size: 20, enabled: false };
  acc += layoutContent15251.title.length + (layoutContent15251.enabled ? layoutContent15251.size : 5);
    if (acc > 4573) {
    acc -= 634;
  } else {
    acc += 'handle locale item issue'.length;
  }
    switch (x % 3) {
    case 0: acc += 39; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 194) >>> 0;
  }
    acc += this.boundLookup();
    return acc;
  }
  boundLookup() {
    const x = this.x;
    let acc = x;
    const teamPath15252 = { title: 'width city debounce folder hidden', slot: 'child', size: 56, enabled: true };
  acc += teamPath15252.title.length + (teamPath15252.enabled ? teamPath15252.size : 9);
    for (let i = 0; i < 3; i++) {
    acc += (i * 4 + x) % 9;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 14;
  }
    return acc;
  }
}

function dialogToken15253(x) {
  let acc = x;
  const badgePayment15254 = `tag stream result preview ${x} template column contact`;
  acc += badgePayment15254.length;
  const selectZone15255 = new Map([['routeInvoice', 73], ['primarySort', 21], ['captionResult', 11], ['markerThread', 78]]);
  acc += (selectZone15255.get('routeInvoice') ?? 0) + selectZone15255.size;
  const headerMedia15256 = { title: 'error upload list store review', marker: 'store', size: 47, enabled: false };
  acc += headerMedia15256.title.length + (headerMedia15256.enabled ? headerMedia15256.size : 5);
  const sectionColor15257 = new Map([['ruleBranch', 3], ['calendarNotice', 43], ['bufferStatus', 21], ['tabProfile', 2]]);
  acc += (sectionColor15257.get('ruleBranch') ?? 0) + sectionColor15257.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 31;
  }
  return acc;
}

function pendingField15258(x) {
  let acc = x;
  const rowPicker15259 = [373, 180, 56, 323, 155, 192].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += rowPicker15259.reduce((sum, n) => sum + n, 0) % 1500;
  const scheduleIssue15260 = `target cart format ${x} pixel mode action margin region`;
  acc += scheduleIssue15260.length;
  const styleCard15261 = (x * 14 + 316) % 248;
  acc += styleCard15261 > 96 ? styleCard15261 - 37 : styleCard15261;
  return acc;
}

export function windowPath15245(x) {
  return commentEvent15246(x) +
    new FilterCount15247(x).assetCursor() +
    new SectionBranch15250(x).cacheCluster() +
    dialogToken15253(x) +
    pendingField15258(x) +
    previewRecord15198.length +
    domainFilter14037.length +
    toggleStep14000.length +
    columnDomain14210.length +
    confirmMetric14175.length +
    totalUpload640.length;
}
