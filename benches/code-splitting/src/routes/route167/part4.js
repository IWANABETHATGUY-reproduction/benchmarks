import { targetDelta29792 } from './part5.js';
import { folderImage28331 } from '../../features/area13/m3.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { projectSearch28433 } from '../../features/area13/m11.js';
import { columnScale767 } from '../../common/0/m13.js';

function offsetMenu29808(x) {
  let acc = x;
  const quotaTarget29809 = (x * 94 + 579) % 159;
  acc += quotaTarget29809 > 11 ? quotaTarget29809 - 25 : quotaTarget29809;
  switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 216) >>> 0;
  }
  const summaryLabel29810 = (x * 73 + 106) % 171;
  acc += summaryLabel29810 > 176 ? summaryLabel29810 - 28 : summaryLabel29810;
  const sectionBalance29811 = { title: 'theme cart', tag: 'payment', size: 10, enabled: false };
  acc += sectionBalance29811.title.length + (sectionBalance29811.enabled ? sectionBalance29811.size : 8);
  const headerSection29812 = [365, 449, 412, 220, 173, 312].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += headerSection29812.reduce((sum, n) => sum + n, 0) % 1471;
  if (acc > 641) {
    acc -= 411;
  } else {
    acc += 'zone card role'.length;
  }
  const statusDelete29813 = { title: 'balance param member region', sort: 'action', size: 11, enabled: true };
  acc += statusDelete29813.title.length + (statusDelete29813.enabled ? statusDelete29813.size : 7);
  const versionLayout29814 = `pending device date code screen ${x} folder collapse cell`;
  acc += versionLayout29814.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 21;
  }
  return acc;
}

class ScaleAnchor29815 {
  constructor(x) {
    this.x = x;
  }
  marginTimer() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"upload": 586}').expand ?? 6;
  } catch {
    acc -= 1;
  }
    acc += this.sourceStatus();
    acc += this.scheduleColumn();
    return acc;
  }
  sourceStatus() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"member": 592}').update ?? 6;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  scheduleColumn() {
    const x = this.x;
    let acc = x;
    const actionButton29816 = [16, 214, 268, 137, 335].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += actionButton29816.reduce((sum, n) => sum + n, 0) % 4664;
    return acc;
  }
}

export function channelTemplate29807(x) {
  return offsetMenu29808(x) +
    new ScaleAnchor29815(x).marginTimer() +
    targetDelta29792.length +
    folderImage28331.length +
    badgeContact28307.length +
    boundDocument28260.length +
    projectSearch28433.length +
    columnScale767.length;
}
