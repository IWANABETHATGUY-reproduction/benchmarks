import { edgeWindow7306 } from './part2.js';
import { queueScore5639 } from '../../features/area0/m18.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { mergeSeries5433 } from '../../features/area0/m6.js';
import { deltaQueue5425 } from '../../features/area0/m5.js';
import { totalUpload640 } from '../../common/0/m1.js';

class PageChild7311 {
  constructor(x) {
    this.x = x;
  }
  templateOption() {
    const x = this.x;
    let acc = x;
    const issueShare7312 = `height ${x} issue profile token color item`;
  acc += issueShare7312.length;
    switch (x % 4) {
    case 0: acc += 44; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 169) >>> 0;
  }
    acc += this.sectionHandle();
    acc += this.closeCursor();
    return acc;
  }
  sectionHandle() {
    const x = this.x;
    let acc = x;
    const userStream7313 = (x * 19 + 177) % 213;
  acc += userStream7313 > 80 ? userStream7313 - 23 : userStream7313;
    const clientCursor7314 = [264, 493, 307, 132].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += clientCursor7314.reduce((sum, n) => sum + n, 0) % 6593;
    return acc;
  }
  closeCursor() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 23 + x) % 26;
  }
    try {
    acc += JSON.parse('{"range": 93}').progress ?? 7;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

class ScheduleLookup7315 {
  constructor(x) {
    this.x = x;
  }
  sectionCursor() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"draft": 667}').delta ?? 6;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 61 + x) % 27;
  }
    const codeRule7316 = (x * 84 + 33) % 180;
  acc += codeRule7316 > 79 ? codeRule7316 - 18 : codeRule7316;
    const shareRange7317 = (x * 48 + 523) % 307;
  acc += shareRange7317 > 115 ? shareRange7317 - 28 : shareRange7317;
    return acc;
  }
}

export function metricNotice7310(x) {
  return new PageChild7311(x).templateOption() +
    new ScheduleLookup7315(x).sectionCursor() +
    edgeWindow7306.length +
    queueScore5639.length +
    featureHistory5386.length +
    mergeSeries5433.length +
    deltaQueue5425.length +
    totalUpload640.length;
}
