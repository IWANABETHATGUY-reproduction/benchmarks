import { auditLimit0 } from '../../core/m0.js';

class ProfileBanner24684 {
  constructor(x) {
    this.x = x;
  }
  tableDelta() {
    const x = this.x;
    let acc = x;
    const pendingPending24685 = new Map([['valueToken', 82], ['versionShadow', 62], ['paddingLabel', 60], ['mergeDashboard', 30], ['clientCode', 57]]);
  acc += (pendingPending24685.get('valueToken') ?? 0) + pendingPending24685.size;
    if (acc > 314) {
    acc -= 818;
  } else {
    acc += 'caption team width'.length;
  }
    const frameUpdate24686 = (x * 94 + 352) % 241;
  acc += frameUpdate24686 > 36 ? frameUpdate24686 - 25 : frameUpdate24686;
    acc += this.bannerShadow();
    acc += this.cardShift();
    return acc;
  }
  bannerShadow() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 41; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 179) >>> 0;
  }
    const paddingMenu24687 = new Map([['imageAmount', 94], ['assetConfig', 42]]);
  acc += (paddingMenu24687.get('imageAmount') ?? 0) + paddingMenu24687.size;
    const debounceCluster24688 = { title: 'update token trend', commit: 'detail', size: 58, enabled: true };
  acc += debounceCluster24688.title.length + (debounceCluster24688.enabled ? debounceCluster24688.size : 1);
    return acc;
  }
  cardShift() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"audit": 817}').route ?? 7;
  } catch {
    acc -= 1;
  }
    const trendNotice24689 = [130, 408, 291].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += trendNotice24689.reduce((sum, n) => sum + n, 0) % 9496;
    for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 24;
  }
    return acc;
  }
}

export function localeEvent24683(x) {
  return new ProfileBanner24684(x).tableDelta() +
    auditLimit0.length;
}
