import { orderSource19944 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';
import { auditLimit0 } from '../../core/m0.js';

class AmountZone19971 {
  constructor(x) {
    this.x = x;
  }
  imageDisplay() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"link": 352}').task ?? 8;
  } catch {
    acc -= 1;
  }
    acc += this.collapseMenu();
    acc += this.bufferSheet();
    return acc;
  }
  collapseMenu() {
    const x = this.x;
    let acc = x;
    const cityExport19972 = `share confirm filter commit ${x} category status route batch order`;
  acc += cityExport19972.length;
    return acc;
  }
  bufferSheet() {
    const x = this.x;
    let acc = x;
    const menuMember19973 = [270, 390, 3, 213, 374, 95, 134, 268].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += menuMember19973.reduce((sum, n) => sum + n, 0) % 8430;
    return acc;
  }
}

export function sheetProject19970(x) {
  return new AmountZone19971(x).imageDisplay() +
    orderSource19944.length +
    expandFeature24.length +
    auditLimit0.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return sheetProject19970(x);
}
