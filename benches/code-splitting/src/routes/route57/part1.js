import { ticketPoint12404 } from '../../features/area4/m2.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { pricePixel12629 } from '../../features/area4/m17.js';
import { quotaDevice724 } from '../../common/0/m9.js';

class ModeTab13788 {
  constructor(x) {
    this.x = x;
  }
  issuePadding() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 58 + x) % 29;
  }
    const invoiceSelect13789 = { title: 'header view', action: 'progress', size: 4, enabled: true };
  acc += invoiceSelect13789.title.length + (invoiceSelect13789.enabled ? invoiceSelect13789.size : 7);
    const shiftMetric13790 = [444, 405, 265, 58, 107].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += shiftMetric13790.reduce((sum, n) => sum + n, 0) % 6924;
    switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 81) >>> 0;
  }
    try {
    acc += JSON.parse('{"invoice": 394}').notice ?? 8;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"padding": 441}').workspace ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function sortMetric13787(x) {
  return new ModeTab13788(x).issuePadding() +
    ticketPoint12404.length +
    groupContact12372.length +
    buttonConfig12381.length +
    pricePixel12629.length +
    quotaDevice724.length;
}
