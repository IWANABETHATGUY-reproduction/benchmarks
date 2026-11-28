import { confirmSlot53 } from '../../core/m3.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function templateSetting21750(x) {
  let acc = x;
  const viewTeam21751 = new Map([['reviewSetting', 45], ['collapseShare', 24]]);
  acc += (viewTeam21751.get('reviewSetting') ?? 0) + viewTeam21751.size;
  const billingPolicy21752 = [173, 393, 72, 257, 309, 276, 43].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += billingPolicy21752.reduce((sum, n) => sum + n, 0) % 4075;
  const zoneDocument21753 = [129, 286, 31, 96, 307, 140, 78, 499].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += zoneDocument21753.reduce((sum, n) => sum + n, 0) % 6454;
  const regionChannel21754 = `column ${x} email share price`;
  acc += regionChannel21754.length;
  try {
    acc += JSON.parse('{"count": 947}').setting ?? 2;
  } catch {
    acc -= 1;
  }
  const folderSearch21755 = { title: 'value header file batch expand', document: 'history', size: 15, enabled: true };
  acc += folderSearch21755.title.length + (folderSearch21755.enabled ? folderSearch21755.size : 3);
  return acc;
}

class TrendBalance21756 {
  constructor(x) {
    this.x = x;
  }
  toggleTarget() {
    const x = this.x;
    let acc = x;
    if (acc > 3063) {
    acc -= 443;
  } else {
    acc += 'hidden store locale'.length;
  }
    switch (x % 5) {
    case 0: acc += 80; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 80) >>> 0;
  }
    acc += this.amountOffset();
    acc += this.bufferStore();
    return acc;
  }
  amountOffset() {
    const x = this.x;
    let acc = x;
    if (acc > 277) {
    acc -= 712;
  } else {
    acc += 'preview price'.length;
  }
    const sectionIcon21757 = { title: 'check region size record project team', record: 'button', size: 23, enabled: false };
  acc += sectionIcon21757.title.length + (sectionIcon21757.enabled ? sectionIcon21757.size : 1);
    return acc;
  }
  bufferStore() {
    const x = this.x;
    let acc = x;
    const fileList21758 = `city source layout month ${x} audit error invoice screen`;
  acc += fileList21758.length;
    const pageColumn21759 = new Map([['versionComment', 86], ['policyResult', 36], ['dialogContent', 37]]);
  acc += (pageColumn21759.get('versionComment') ?? 0) + pageColumn21759.size;
    return acc;
  }
}

function popupEvent21760(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 49 + x) % 8;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 36 + x) % 16;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 11;
  }
  switch (x % 3) {
    case 0: acc += 73; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 220) >>> 0;
  }
  if (acc > 4960) {
    acc -= 365;
  } else {
    acc += 'panel dashboard workspace request'.length;
  }
  return acc;
}

export function addressContent21749(x) {
  return templateSetting21750(x) +
    new TrendBalance21756(x).toggleTarget() +
    popupEvent21760(x) +
    confirmSlot53.length +
    screenAnchor645.length;
}
