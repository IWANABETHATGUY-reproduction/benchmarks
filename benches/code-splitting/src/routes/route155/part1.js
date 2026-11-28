import { errorTarget28215 } from './part2.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { commentBound26632 } from '../../features/area12/m9.js';
import { batchTeam26461 } from '../../features/area12/m3.js';
import { indexSize26431 } from '../../features/area12/m1.js';

class DialogHidden28221 {
  constructor(x) {
    this.x = x;
  }
  columnClose() {
    const x = this.x;
    let acc = x;
    const zoneCustomer28222 = { title: 'height request action', thread: 'token', size: 16, enabled: false };
  acc += zoneCustomer28222.title.length + (zoneCustomer28222.enabled ? zoneCustomer28222.size : 9);
    for (let i = 0; i < 2; i++) {
    acc += (i * 41 + x) % 17;
  }
    acc += this.shadowMedia();
    acc += this.mergeToken();
    return acc;
  }
  shadowMedia() {
    const x = this.x;
    let acc = x;
    const rangePrimary28223 = (x * 36 + 921) % 335;
  acc += rangePrimary28223 > 102 ? rangePrimary28223 - 45 : rangePrimary28223;
    switch (x % 3) {
    case 0: acc += 83; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 203) >>> 0;
  }
    return acc;
  }
  mergeToken() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 10;
  }
    if (acc > 160) {
    acc -= 65;
  } else {
    acc += 'rule event'.length;
  }
    return acc;
  }
}

function totalPending28224(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 33; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 35) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 30 + x) % 22;
  }
  const headerPixel28225 = [272, 374, 368].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += headerPixel28225.reduce((sum, n) => sum + n, 0) % 7074;
  const assetShare28226 = (x * 94 + 443) % 249;
  acc += assetShare28226 > 12 ? assetShare28226 - 5 : assetShare28226;
  return acc;
}

export function policyFile28220(x) {
  return new DialogHidden28221(x).columnClose() +
    totalPending28224(x) +
    errorTarget28215.length +
    headerQuery26418.length +
    commentBound26632.length +
    batchTeam26461.length +
    indexSize26431.length;
}
