import { sizeCell8 } from '../../core/m1.js';

class TagProject16215 {
  constructor(x) {
    this.x = x;
  }
  tokenSource() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"mode": 578}').lookup ?? 7;
  } catch {
    acc -= 1;
  }
    const regionFile16216 = (x * 61 + 632) % 18;
  acc += regionFile16216 > 16 ? regionFile16216 - 31 : regionFile16216;
    acc += this.frameRole();
    acc += this.closeSection();
    return acc;
  }
  frameRole() {
    const x = this.x;
    let acc = x;
    const accountTable16217 = (x * 18 + 654) % 363;
  acc += accountTable16217 > 64 ? accountTable16217 - 45 : accountTable16217;
    const marginStream16218 = `hover draft ${x} edge display`;
  acc += marginStream16218.length;
    return acc;
  }
  closeSection() {
    const x = this.x;
    let acc = x;
    const slotUpload16219 = { title: 'thread hidden customer balance share', category: 'month', size: 61, enabled: false };
  acc += slotUpload16219.title.length + (slotUpload16219.enabled ? slotUpload16219.size : 5);
    const auditProject16220 = (x * 6 + 927) % 310;
  acc += auditProject16220 > 62 ? auditProject16220 - 12 : auditProject16220;
    return acc;
  }
}

class CursorBilling16221 {
  constructor(x) {
    this.x = x;
  }
  deltaMode() {
    const x = this.x;
    let acc = x;
    const inputParam16222 = new Map([['visiblePicker', 96], ['commentUpload', 30], ['streamEvent', 21], ['markerDomain', 73], ['supportHeader', 90]]);
  acc += (inputParam16222.get('visiblePicker') ?? 0) + inputParam16222.size;
    const statusDomain16223 = new Map([['dataAsset', 59], ['threadDrawer', 74], ['planReview', 97]]);
  acc += (statusDomain16223.get('dataAsset') ?? 0) + statusDomain16223.size;
    const sectionQuery16224 = new Map([['cityVendor', 49], ['addressPixel', 72], ['buttonAddress', 41]]);
  acc += (sectionQuery16224.get('cityVendor') ?? 0) + sectionQuery16224.size;
    try {
    acc += JSON.parse('{"feature": 510}').record ?? 4;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"token": 507}').notice ?? 9;
  } catch {
    acc -= 1;
  }
    const headerFocus16225 = new Map([['resultExport', 61], ['panelDisplay', 7], ['workspaceFile', 33], ['userCategory', 2]]);
  acc += (headerFocus16225.get('resultExport') ?? 0) + headerFocus16225.size;
    try {
    acc += JSON.parse('{"edge": 779}').step ?? 9;
  } catch {
    acc -= 1;
  }
    const periodQueue16226 = (x * 75 + 86) % 287;
  acc += periodQueue16226 > 62 ? periodQueue16226 - 47 : periodQueue16226;
    for (let i = 0; i < 2; i++) {
    acc += (i * 50 + x) % 10;
  }
    return acc;
  }
}

export function bufferLookup16214(x) {
  return new TagProject16215(x).tokenSource() +
    new CursorBilling16221(x).deltaMode() +
    sizeCell8.length;
}
