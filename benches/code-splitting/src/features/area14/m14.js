import { filterChart29888 } from './m1.js';
import { cursorToken87 } from '../../core/m5.js';
import { cartCategory631 } from '../../common/0/m0.js';

function eventFile30068(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 41; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 27 + x) % 18;
  }
  const updateIssue30069 = (x * 62 + 872) % 33;
  acc += updateIssue30069 > 128 ? updateIssue30069 - 40 : updateIssue30069;
  return acc;
}

class HiddenEmail30070 {
  constructor(x) {
    this.x = x;
  }
  zoneSearch() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 39 + x) % 23;
  }
    const zoneContext30071 = `value digest display ${x} pending thread`;
  acc += zoneContext30071.length;
    acc += this.deltaTarget();
    return acc;
  }
  deltaTarget() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 28;
  }
    switch (x % 3) {
    case 0: acc += 61; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 25) >>> 0;
  }
    return acc;
  }
}

function fileDelete30072(x) {
  let acc = x;
  const displayDebounce30073 = [311, 420, 1, 345, 129, 3, 195, 245].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += displayDebounce30073.reduce((sum, n) => sum + n, 0) % 6229;
  for (let i = 0; i < 2; i++) {
    acc += (i * 55 + x) % 26;
  }
  const fieldMember30074 = [0, 259, 169].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += fieldMember30074.reduce((sum, n) => sum + n, 0) % 4477;
  switch (x % 3) {
    case 0: acc += 26; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 6) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 143) >>> 0;
  }
  const reviewRoute30075 = new Map([['deviceDelete', 85], ['pointLimit', 64]]);
  acc += (reviewRoute30075.get('deviceDelete') ?? 0) + reviewRoute30075.size;
  const anchorTitle30076 = { title: 'route stream preview theme sample score', scope: 'filter', size: 55, enabled: false };
  acc += anchorTitle30076.title.length + (anchorTitle30076.enabled ? anchorTitle30076.size : 9);
  const domainCell30077 = [158, 86, 399, 493].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += domainCell30077.reduce((sum, n) => sum + n, 0) % 6926;
  return acc;
}

export function targetCursor30067(x) {
  return eventFile30068(x) +
    new HiddenEmail30070(x).zoneSearch() +
    fileDelete30072(x) +
    filterChart29888.length +
    cursorToken87.length +
    cartCategory631.length;
}
