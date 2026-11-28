import { popupSeries438 } from '../../core/m28.js';
import { labelReport886 } from '../../common/0/m19.js';

class InvoiceRegion15709 {
  constructor(x) {
    this.x = x;
  }
  updateZone() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 23 + x) % 7;
  }
    const contentNotice15710 = `channel ${x} apply`;
  acc += contentNotice15710.length;
    switch (x % 5) {
    case 0: acc += 6; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 187) >>> 0;
  }
    const widthBlock15711 = [499, 79, 268].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += widthBlock15711.reduce((sum, n) => sum + n, 0) % 6484;
    for (let i = 0; i < 2; i++) {
    acc += (i * 12 + x) % 31;
  }
    return acc;
  }
}

function themeUpdate15712(x) {
  let acc = x;
  const accountSearch15713 = [494, 435, 267].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += accountSearch15713.reduce((sum, n) => sum + n, 0) % 8049;
  const summarySupport15714 = new Map([['checkChannel', 64], ['emailDrawer', 13]]);
  acc += (summarySupport15714.get('checkChannel') ?? 0) + summarySupport15714.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 28 + x) % 23;
  }
  const vendorQueue15715 = { title: 'count cache', path: 'request', size: 1, enabled: true };
  acc += vendorQueue15715.title.length + (vendorQueue15715.enabled ? vendorQueue15715.size : 1);
  const branchLocale15716 = [43, 334, 130, 493, 249, 337, 170, 277].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += branchLocale15716.reduce((sum, n) => sum + n, 0) % 2575;
  const bannerComment15717 = (x * 85 + 962) % 326;
  acc += bannerComment15717 > 22 ? bannerComment15717 - 24 : bannerComment15717;
  return acc;
}

export function noticeStatus15708(x) {
  return new InvoiceRegion15709(x).updateZone() +
    themeUpdate15712(x) +
    popupSeries438.length +
    labelReport886.length;
}
