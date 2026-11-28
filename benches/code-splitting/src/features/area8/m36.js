import { cursorToken87 } from '../../core/m5.js';

function groupTotal19729(x) {
  let acc = x;
  const cartContext19730 = { title: 'display pending lookup count asset', cursor: 'customer', size: 57, enabled: true };
  acc += cartContext19730.title.length + (cartContext19730.enabled ? cartContext19730.size : 3);
  const cartCategory19731 = new Map([['versionLayout', 48], ['modalHidden', 55], ['commitCluster', 1], ['auditScore', 45]]);
  acc += (cartCategory19731.get('versionLayout') ?? 0) + cartCategory19731.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 75 + x) % 9;
  }
  if (acc > 2872) {
    acc -= 309;
  } else {
    acc += 'result'.length;
  }
  const itemTab19732 = new Map([['captionNotice', 40], ['applyIcon', 99], ['limitTag', 82], ['menuSheet', 25], ['issueProgress', 50]]);
  acc += (itemTab19732.get('captionNotice') ?? 0) + itemTab19732.size;
  const cacheLink19733 = { title: 'content header message', row: 'timer', size: 57, enabled: true };
  acc += cacheLink19733.title.length + (cacheLink19733.enabled ? cacheLink19733.size : 6);
  return acc;
}

class CategoryImage19734 {
  constructor(x) {
    this.x = x;
  }
  badgeColumn() {
    const x = this.x;
    let acc = x;
    const valueData19735 = [379, 304, 323, 268, 490, 440, 345].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += valueData19735.reduce((sum, n) => sum + n, 0) % 1790;
    try {
    acc += JSON.parse('{"bound": 104}').bound ?? 7;
  } catch {
    acc -= 1;
  }
    acc += this.pointMargin();
    return acc;
  }
  pointMargin() {
    const x = this.x;
    let acc = x;
    const contentGroup19736 = new Map([['totalVendor', 69], ['linkMode', 8], ['quotaStep', 80], ['templateMarker', 23]]);
  acc += (contentGroup19736.get('totalVendor') ?? 0) + contentGroup19736.size;
    const drawerSample19737 = new Map([['indexRule', 89], ['totalPanel', 13], ['lookupCount', 55], ['ticketZone', 84]]);
  acc += (drawerSample19737.get('indexRule') ?? 0) + drawerSample19737.size;
    return acc;
  }
}

class BannerMessage19738 {
  constructor(x) {
    this.x = x;
  }
  paddingQuery() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 12;
  }
    const themeAction19739 = `history child drawer ${x} field debounce price margin`;
  acc += themeAction19739.length;
    return acc;
  }
}

export function ticketSample19728(x) {
  return groupTotal19729(x) +
    new CategoryImage19734(x).badgeColumn() +
    new BannerMessage19738(x).paddingQuery() +
    cursorToken87.length;
}
