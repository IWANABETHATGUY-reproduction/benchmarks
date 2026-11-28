import { taskQuota24627 } from '../../features/area11/m0.js';
import { scopeStyle24847 } from '../../features/area11/m14.js';
import { folderAsset587 } from '../../core/m38.js';

class LayoutEdge25207 {
  constructor(x) {
    this.x = x;
  }
  searchCity() {
    const x = this.x;
    let acc = x;
    if (acc > 2902) {
    acc -= 142;
  } else {
    acc += 'search store'.length;
  }
    acc += this.codeLayout();
    acc += this.expandPrice();
    return acc;
  }
  codeLayout() {
    const x = this.x;
    let acc = x;
    const pendingSection25208 = new Map([['sessionChart', 98], ['deviceQuota', 80], ['totalOwner', 45], ['stepImage', 24], ['stepCard', 95]]);
  acc += (pendingSection25208.get('sessionChart') ?? 0) + pendingSection25208.size;
    return acc;
  }
  expandPrice() {
    const x = this.x;
    let acc = x;
    const captionTable25209 = `session review ${x} rule`;
  acc += captionTable25209.length;
    return acc;
  }
}

export function detailField25206(x) {
  return new LayoutEdge25207(x).searchCity() +
    taskQuota24627.length +
    scopeStyle24847.length +
    folderAsset587.length;
}
