import { groupEdge27114 } from './part3.js';
import { contactFilter26655 } from '../../features/area12/m11.js';
import { invoiceMargin26726 } from '../../features/area12/m17.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { batchTeam26461 } from '../../features/area12/m3.js';
import { chartFormat2438 } from '../../common/2/m123.js';

class ClientToken27119 {
  constructor(x) {
    this.x = x;
  }
  amountFrame() {
    const x = this.x;
    let acc = x;
    const emailDigest27120 = [246, 463, 204, 66, 351].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += emailDigest27120.reduce((sum, n) => sum + n, 0) % 7116;
    const blockFormat27121 = new Map([['detailModel', 95], ['handleLocale', 32]]);
  acc += (blockFormat27121.get('detailModel') ?? 0) + blockFormat27121.size;
    for (let i = 0; i < 4; i++) {
    acc += (i * 59 + x) % 23;
  }
    acc += this.paddingScale();
    acc += this.domainPosition();
    return acc;
  }
  paddingScale() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"span": 293}').view ?? 6;
  } catch {
    acc -= 1;
  }
    const balanceAddress27122 = `price draft ${x} total delta`;
  acc += balanceAddress27122.length;
    const reportClient27123 = `hover account ${x} input category contact trend`;
  acc += reportClient27123.length;
    return acc;
  }
  domainPosition() {
    const x = this.x;
    let acc = x;
    const searchVisible27124 = `dashboard limit update ${x} history view param expand`;
  acc += searchVisible27124.length;
    const ticketStore27125 = `cell domain step stream theme ${x} select date`;
  acc += ticketStore27125.length;
    if (acc > 911) {
    acc -= 601;
  } else {
    acc += 'stream record model'.length;
  }
    return acc;
  }
}

function windowLimit27126(x) {
  let acc = x;
  if (acc > 1467) {
    acc -= 533;
  } else {
    acc += 'index hidden card'.length;
  }
  const codeHandle27127 = { title: 'update image display visible issue', menu: 'popup', size: 53, enabled: true };
  acc += codeHandle27127.title.length + (codeHandle27127.enabled ? codeHandle27127.size : 2);
  try {
    acc += JSON.parse('{"cancel": 123}').team ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function roleSelect27118(x) {
  return new ClientToken27119(x).amountFrame() +
    windowLimit27126(x) +
    groupEdge27114.length +
    contactFilter26655.length +
    invoiceMargin26726.length +
    headerQuery26418.length +
    batchTeam26461.length +
    chartFormat2438.length;
}
