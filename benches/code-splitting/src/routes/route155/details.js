import { projectEdge26777 } from '../../features/area12/m22.js';
import { indexSize26431 } from '../../features/area12/m1.js';
import { headerQuery26418 } from '../../features/area12/m0.js';

function priceSupport28238(x) {
  let acc = x;
  const filterRoute28239 = new Map([['cellAddress', 5], ['profilePopup', 16], ['documentSample', 59]]);
  acc += (filterRoute28239.get('cellAddress') ?? 0) + filterRoute28239.size;
  const seriesPrice28240 = { title: 'input email channel amount', sort: 'context', size: 53, enabled: false };
  acc += seriesPrice28240.title.length + (seriesPrice28240.enabled ? seriesPrice28240.size : 1);
  const workspaceReport28241 = { title: 'device update action menu commit result', model: 'height', size: 61, enabled: false };
  acc += workspaceReport28241.title.length + (workspaceReport28241.enabled ? workspaceReport28241.size : 2);
  switch (x % 4) {
    case 0: acc += 35; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 65) >>> 0;
  }
  return acc;
}

function confirmTask28242(x) {
  let acc = x;
  const emailStatus28243 = new Map([['countFeature', 59], ['numberBorder', 13]]);
  acc += (emailStatus28243.get('countFeature') ?? 0) + emailStatus28243.size;
  const numberCart28244 = `digest anchor ${x} plan page calendar entry shift`;
  acc += numberCart28244.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 18;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 10;
  }
  const batchHeader28245 = [251, 296, 392, 265].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += batchHeader28245.reduce((sum, n) => sum + n, 0) % 4077;
  return acc;
}

class MonthPicker28246 {
  constructor(x) {
    this.x = x;
  }
  tokenReview() {
    const x = this.x;
    let acc = x;
    const groupCell28247 = [295, 346, 368, 499, 334, 125, 126, 4].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += groupCell28247.reduce((sum, n) => sum + n, 0) % 2950;
    if (acc > 4801) {
    acc -= 778;
  } else {
    acc += 'footer period pixel'.length;
  }
    const periodPending28248 = new Map([['cursorStep', 76], ['detailZone', 19], ['entryResult', 95], ['valueQueue', 55], ['policyFeature', 36]]);
  acc += (periodPending28248.get('cursorStep') ?? 0) + periodPending28248.size;
    acc += this.versionView();
    acc += this.windowCard();
    return acc;
  }
  versionView() {
    const x = this.x;
    let acc = x;
    const childClose28249 = { title: 'header result', limit: 'role', size: 16, enabled: false };
  acc += childClose28249.title.length + (childClose28249.enabled ? childClose28249.size : 3);
    try {
    acc += JSON.parse('{"screen": 641}').stream ?? 2;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 25; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 39) >>> 0;
  }
    return acc;
  }
  windowCard() {
    const x = this.x;
    let acc = x;
    const trendAction28250 = [280, 150, 453, 150, 303, 20, 21].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += trendAction28250.reduce((sum, n) => sum + n, 0) % 4375;
    if (acc > 3833) {
    acc -= 172;
  } else {
    acc += 'query'.length;
  }
    if (acc > 4445) {
    acc -= 505;
  } else {
    acc += 'delete path account link'.length;
  }
    return acc;
  }
}

class DetailRow28251 {
  constructor(x) {
    this.x = x;
  }
  recordSource() {
    const x = this.x;
    let acc = x;
    const tagStore28252 = (x * 83 + 965) % 264;
  acc += tagStore28252 > 148 ? tagStore28252 - 45 : tagStore28252;
    for (let i = 0; i < 2; i++) {
    acc += (i * 48 + x) % 27;
  }
    if (acc > 213) {
    acc -= 401;
  } else {
    acc += 'comment audit'.length;
  }
    const commentResult28253 = { title: 'delta plan', style: 'setting', size: 64, enabled: true };
  acc += commentResult28253.title.length + (commentResult28253.enabled ? commentResult28253.size : 6);
    const auditDocument28254 = { title: 'cluster slot', task: 'primary', size: 36, enabled: false };
  acc += auditDocument28254.title.length + (auditDocument28254.enabled ? auditDocument28254.size : 2);
    const linkCommit28255 = [152, 246, 56].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += linkCommit28255.reduce((sum, n) => sum + n, 0) % 5455;
    return acc;
  }
}

export function indexSession28237(x) {
  return priceSupport28238(x) +
    confirmTask28242(x) +
    new MonthPicker28246(x).tokenReview() +
    new DetailRow28251(x).recordSource() +
    projectEdge26777.length +
    indexSize26431.length +
    headerQuery26418.length;
}
