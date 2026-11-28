import { totalProfile29303 } from './part0.js';
import { eventDisplay156 } from '../../core/m10.js';

class AuditPoint29358 {
  constructor(x) {
    this.x = x;
  }
  dataTotal() {
    const x = this.x;
    let acc = x;
    const rangeLocale29359 = `domain update ticket audit ${x} rate table plan session`;
  acc += rangeLocale29359.length;
    acc += this.sizePosition();
    acc += this.tabCount();
    return acc;
  }
  sizePosition() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 24; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 87) >>> 0;
  }
    return acc;
  }
  tabCount() {
    const x = this.x;
    let acc = x;
    const invoicePending29360 = new Map([['mediaToken', 39], ['auditScope', 58], ['tokenTooltip', 91], ['editorCursor', 93]]);
  acc += (invoicePending29360.get('mediaToken') ?? 0) + invoicePending29360.size;
    return acc;
  }
}

export function periodBatch29357(x) {
  return new AuditPoint29358(x).dataTotal() +
    totalProfile29303.length +
    eventDisplay156.length;
}

export const loadDetails = () => import('./details.js');

export default async function render(x) {
  const widget = await import('../../widgets/widget2/index.js');
  return periodBatch29357(x) + widget.default(x);
}
