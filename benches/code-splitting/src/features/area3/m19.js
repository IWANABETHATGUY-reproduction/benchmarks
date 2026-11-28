import { auditLimit0 } from '../../core/m0.js';

class BlockFlag10877 {
  constructor(x) {
    this.x = x;
  }
  sortCode() {
    const x = this.x;
    let acc = x;
    const storeWorkspace10878 = (x * 86 + 609) % 359;
  acc += storeWorkspace10878 > 84 ? storeWorkspace10878 - 44 : storeWorkspace10878;
    switch (x % 4) {
    case 0: acc += 33; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 161) >>> 0;
  }
    acc += this.itemCard();
    return acc;
  }
  itemCard() {
    const x = this.x;
    let acc = x;
    const iconLayout10879 = new Map([['totalDetail', 12], ['paymentMenu', 95]]);
  acc += (iconLayout10879.get('totalDetail') ?? 0) + iconLayout10879.size;
    const hoverPolicy10880 = new Map([['sessionAccount', 40], ['profileSlot', 0], ['popupCell', 41]]);
  acc += (hoverPolicy10880.get('sessionAccount') ?? 0) + hoverPolicy10880.size;
    return acc;
  }
}

function pixelFeature10881(x) {
  let acc = x;
  const dataRecord10882 = { title: 'active delta offset vendor', anchor: 'cell', size: 56, enabled: false };
  acc += dataRecord10882.title.length + (dataRecord10882.enabled ? dataRecord10882.size : 3);
  const cacheAudit10883 = (x * 15 + 810) % 98;
  acc += cacheAudit10883 > 33 ? cacheAudit10883 - 40 : cacheAudit10883;
  return acc;
}

export function priceAccount10876(x) {
  return new BlockFlag10877(x).sortCode() +
    pixelFeature10881(x) +
    auditLimit0.length;
}
