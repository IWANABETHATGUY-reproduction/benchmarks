import { seriesMonth7318 } from './part0.js';
import { parentEdge430 } from '../../core/m27.js';

class TicketExport7324 {
  constructor(x) {
    this.x = x;
  }
  deleteNumber() {
    const x = this.x;
    let acc = x;
    const deleteAction7325 = { title: 'history window digest notice active', shift: 'group', size: 51, enabled: true };
  acc += deleteAction7325.title.length + (deleteAction7325.enabled ? deleteAction7325.size : 4);
    acc += this.tokenTotal();
    acc += this.visibleOption();
    return acc;
  }
  tokenTotal() {
    const x = this.x;
    let acc = x;
    const amountCustomer7326 = (x * 90 + 230) % 469;
  acc += amountCustomer7326 > 127 ? amountCustomer7326 - 3 : amountCustomer7326;
    return acc;
  }
  visibleOption() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 99) >>> 0;
  }
    return acc;
  }
}

function confirmWorkspace7327(x) {
  let acc = x;
  const widthDetail7328 = `metric group scope ${x} digest`;
  acc += widthDetail7328.length;
  const paymentLink7329 = { title: 'theme result', query: 'active', size: 32, enabled: true };
  acc += paymentLink7329.title.length + (paymentLink7329.enabled ? paymentLink7329.size : 3);
  return acc;
}

export function assetScope7323(x) {
  return new TicketExport7324(x).deleteNumber() +
    confirmWorkspace7327(x) +
    seriesMonth7318.length +
    parentEdge430.length;
}

export default function render(x) {
  return assetScope7323(x);
}
