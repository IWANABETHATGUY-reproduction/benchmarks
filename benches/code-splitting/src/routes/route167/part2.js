import { dashboardExpand29817 } from './part3.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { seriesContent28546 } from '../../features/area13/m17.js';
import { fieldAmount28340 } from '../../features/area13/m4.js';

function stepScreen29835(x) {
  let acc = x;
  const regionBatch29836 = new Map([['cacheInvoice', 61], ['deltaDocument', 34], ['fileDelta', 15], ['rangeTemplate', 92]]);
  acc += (regionBatch29836.get('cacheInvoice') ?? 0) + regionBatch29836.size;
  const checkFrame29837 = new Map([['priceStore', 2], ['memberList', 54]]);
  acc += (checkFrame29837.get('priceStore') ?? 0) + checkFrame29837.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 7;
  }
  const ruleLimit29838 = (x * 29 + 434) % 331;
  acc += ruleLimit29838 > 43 ? ruleLimit29838 - 42 : ruleLimit29838;
  const sourcePolicy29839 = `code param ${x} format plan value`;
  acc += sourcePolicy29839.length;
  const cancelSpan29840 = new Map([['detailCursor', 6], ['detailApply', 17]]);
  acc += (cancelSpan29840.get('detailCursor') ?? 0) + cancelSpan29840.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 14;
  }
  return acc;
}

class TableHistory29841 {
  constructor(x) {
    this.x = x;
  }
  storeNumber() {
    const x = this.x;
    let acc = x;
    const resultImage29842 = new Map([['clusterSection', 25], ['hiddenHover', 65], ['codeAddress', 51]]);
  acc += (resultImage29842.get('clusterSection') ?? 0) + resultImage29842.size;
    acc += this.ticketStore();
    acc += this.auditTotal();
    return acc;
  }
  ticketStore() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 9;
  }
    return acc;
  }
  auditTotal() {
    const x = this.x;
    let acc = x;
    const searchHover29843 = { title: 'tab thread lookup', merge: 'queue', size: 17, enabled: true };
  acc += searchHover29843.title.length + (searchHover29843.enabled ? searchHover29843.size : 7);
    return acc;
  }
}

export function columnSelect29834(x) {
  return stepScreen29835(x) +
    new TableHistory29841(x).storeNumber() +
    dashboardExpand29817.length +
    pointQuery28298.length +
    badgeContact28307.length +
    seriesContent28546.length +
    fieldAmount28340.length;
}
