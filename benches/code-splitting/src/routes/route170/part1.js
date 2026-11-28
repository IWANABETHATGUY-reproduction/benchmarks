import { debounceThread29931 } from '../../features/area14/m4.js';
import { accountMetric29926 } from '../../features/area14/m3.js';
import { slotPreview29969 } from '../../features/area14/m7.js';
import { cartCategory631 } from '../../common/0/m0.js';

class GroupEdge30773 {
  constructor(x) {
    this.x = x;
  }
  zoneProfile() {
    const x = this.x;
    let acc = x;
    if (acc > 1919) {
    acc -= 891;
  } else {
    acc += 'route range team section'.length;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 39 + x) % 14;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 18;
  }
    acc += this.filterAnchor();
    return acc;
  }
  filterAnchor() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 18;
  }
    if (acc > 2024) {
    acc -= 60;
  } else {
    acc += 'check'.length;
  }
    const noticeColumn30774 = (x * 29 + 790) % 174;
  acc += noticeColumn30774 > 81 ? noticeColumn30774 - 50 : noticeColumn30774;
    return acc;
  }
}

function balanceTarget30775(x) {
  let acc = x;
  const deleteChild30776 = (x * 73 + 405) % 475;
  acc += deleteChild30776 > 32 ? deleteChild30776 - 7 : deleteChild30776;
  const tabLayout30777 = new Map([['digestParent', 37], ['bannerTrack', 73]]);
  acc += (tabLayout30777.get('digestParent') ?? 0) + tabLayout30777.size;
  const pathCluster30778 = `padding rule ${x} profile branch`;
  acc += pathCluster30778.length;
  try {
    acc += JSON.parse('{"route": 426}').update ?? 6;
  } catch {
    acc -= 1;
  }
  const versionPlan30779 = new Map([['layoutFilter', 24], ['headerBadge', 8]]);
  acc += (versionPlan30779.get('layoutFilter') ?? 0) + versionPlan30779.size;
  return acc;
}

export function sectionSearch30772(x) {
  return new GroupEdge30773(x).zoneProfile() +
    balanceTarget30775(x) +
    debounceThread29931.length +
    accountMetric29926.length +
    slotPreview29969.length +
    cartCategory631.length;
}
