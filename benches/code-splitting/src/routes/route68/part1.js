import { deleteAnchor15441 } from './part2.js';
import { branchCell14019 } from '../../features/area5/m3.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { rateCluster14014 } from '../../features/area5/m2.js';
import { tabCategory672 } from '../../common/0/m6.js';

class VersionTrack15464 {
  constructor(x) {
    this.x = x;
  }
  collapseConfirm() {
    const x = this.x;
    let acc = x;
    if (acc > 3935) {
    acc -= 996;
  } else {
    acc += 'total notice cache toggle'.length;
  }
    acc += this.rateTag();
    acc += this.memberGroup();
    return acc;
  }
  rateTag() {
    const x = this.x;
    let acc = x;
    const menuClose15465 = new Map([['dataConfirm', 12], ['shareSearch', 1], ['auditColumn', 26]]);
  acc += (menuClose15465.get('dataConfirm') ?? 0) + menuClose15465.size;
    return acc;
  }
  memberGroup() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 10;
  }
    return acc;
  }
}

function footerProject15466(x) {
  let acc = x;
  if (acc > 3718) {
    acc -= 198;
  } else {
    acc += 'tag month'.length;
  }
  return acc;
}

export function domainScale15463(x) {
  return new VersionTrack15464(x).collapseConfirm() +
    footerProject15466(x) +
    deleteAnchor15441.length +
    branchCell14019.length +
    toggleStep14000.length +
    rateCluster14014.length +
    tabCategory672.length;
}
