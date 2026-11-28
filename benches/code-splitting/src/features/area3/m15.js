import { fromEvent as rxFromEvent } from 'rxjs';
import { confirmBatch10578 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function emailMonth10825(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"action": 812}').project ?? 7;
  } catch {
    acc -= 1;
  }
  const lookupNotice10826 = { title: 'price delta category', item: 'cache', size: 25, enabled: true };
  acc += lookupNotice10826.title.length + (lookupNotice10826.enabled ? lookupNotice10826.size : 7);
  try {
    acc += JSON.parse('{"workspace": 212}').footer ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

class SortScore10827 {
  constructor(x) {
    this.x = x;
  }
  activeSetting() {
    const x = this.x;
    let acc = x;
    const requestTrack10828 = { title: 'project request', report: 'folder', size: 33, enabled: false };
  acc += requestTrack10828.title.length + (requestTrack10828.enabled ? requestTrack10828.size : 5);
    if (acc > 3223) {
    acc -= 948;
  } else {
    acc += 'entry option window cache'.length;
  }
    try {
    acc += JSON.parse('{"check": 876}').export ?? 1;
  } catch {
    acc -= 1;
  }
    acc += this.contextClose();
    return acc;
  }
  contextClose() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 42; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 54) >>> 0;
  }
    const userDevice10829 = (x * 66 + 983) % 471;
  acc += userDevice10829 > 115 ? userDevice10829 - 29 : userDevice10829;
    const codeLoader10830 = { title: 'content context slot vendor menu', series: 'child', size: 27, enabled: false };
  acc += codeLoader10830.title.length + (codeLoader10830.enabled ? codeLoader10830.size : 8);
    return acc;
  }
}

class SpanStatus10831 {
  constructor(x) {
    this.x = x;
  }
  previewDocument() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 45 + x) % 12;
  }
    acc += this.cardSample();
    acc += this.cancelOrder();
    return acc;
  }
  cardSample() {
    const x = this.x;
    let acc = x;
    const debounceDialog10832 = { title: 'number dashboard target client size', code: 'popup', size: 43, enabled: true };
  acc += debounceDialog10832.title.length + (debounceDialog10832.enabled ? debounceDialog10832.size : 4);
    return acc;
  }
  cancelOrder() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"notice": 580}').owner ?? 4;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function layoutToggle10833(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 89; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 187) >>> 0;
  }
  const menuSummary10834 = [304, 358, 418, 8].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += menuSummary10834.reduce((sum, n) => sum + n, 0) % 6055;
  return acc;
}

export function storeTask10824(x) {
  return emailMonth10825(x) +
    new SortScore10827(x).activeSetting() +
    new SpanStatus10831(x).previewDocument() +
    layoutToggle10833(x) +
    rxFromEvent.length +
    confirmBatch10578.length +
    auditLimit0.length;
}
