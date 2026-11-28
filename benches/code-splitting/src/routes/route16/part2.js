import { taskEditor8284 } from './part3.js';
import { menuTheme7458 } from '../../features/area1/m10.js';
import { boundTimer7397 } from '../../features/area1/m6.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';

class TagCart8298 {
  constructor(x) {
    this.x = x;
  }
  totalScore() {
    const x = this.x;
    let acc = x;
    const queueAmount8299 = (x * 19 + 952) % 24;
  acc += queueAmount8299 > 177 ? queueAmount8299 - 27 : queueAmount8299;
    const cancelOrder8300 = `image layout batch message session ${x} billing comment address active`;
  acc += cancelOrder8300.length;
    const assetOwner8301 = { title: 'caption store', toggle: 'upload', size: 14, enabled: false };
  acc += assetOwner8301.title.length + (assetOwner8301.enabled ? assetOwner8301.size : 8);
    const trendStyle8302 = new Map([['commentMonth', 92], ['assetDomain', 79], ['ownerSlot', 23], ['previewTimer', 44], ['deltaTimer', 88]]);
  acc += (trendStyle8302.get('commentMonth') ?? 0) + trendStyle8302.size;
    return acc;
  }
}

export function profileZone8297(x) {
  return new TagCart8298(x).totalScore() +
    taskEditor8284.length +
    menuTheme7458.length +
    boundTimer7397.length +
    paymentIcon7330.length;
}
