import { teamPath24885 } from '../../features/area11/m16.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { detailCommit24644 } from '../../features/area11/m2.js';
import { scaleDocument981 } from '../../common/0/m26.js';

function balanceRate26018(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"dashboard": 903}').item ?? 3;
  } catch {
    acc -= 1;
  }
  const pathHeight26019 = [170, 35, 256, 289].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += pathHeight26019.reduce((sum, n) => sum + n, 0) % 443;
  for (let i = 0; i < 2; i++) {
    acc += (i * 54 + x) % 28;
  }
  const messageHeader26020 = (x * 40 + 427) % 277;
  acc += messageHeader26020 > 97 ? messageHeader26020 - 24 : messageHeader26020;
  return acc;
}

class StoreStyle26021 {
  constructor(x) {
    this.x = x;
  }
  invoiceWorkspace() {
    const x = this.x;
    let acc = x;
    if (acc > 2542) {
    acc -= 958;
  } else {
    acc += 'thread'.length;
  }
    const displaySupport26022 = new Map([['totalRow', 5], ['footerTimer', 22], ['cartColumn', 91], ['sessionIndex', 13]]);
  acc += (displaySupport26022.get('totalRow') ?? 0) + displaySupport26022.size;
    const expandClient26023 = new Map([['teamIcon', 55], ['historyDomain', 52]]);
  acc += (expandClient26023.get('teamIcon') ?? 0) + expandClient26023.size;
    const contextCart26024 = { title: 'card digest', point: 'record', size: 9, enabled: false };
  acc += contextCart26024.title.length + (contextCart26024.enabled ? contextCart26024.size : 5);
    const marginToken26025 = { title: 'row size member', invoice: 'list', size: 36, enabled: false };
  acc += marginToken26025.title.length + (marginToken26025.enabled ? marginToken26025.size : 5);
    const reviewPanel26026 = (x * 12 + 252) % 153;
  acc += reviewPanel26026 > 73 ? reviewPanel26026 - 6 : reviewPanel26026;
    const sortConfirm26027 = new Map([['contextSelect', 79], ['scaleContent', 66], ['tooltipEmail', 36], ['branchPage', 49], ['domainDisplay', 17]]);
  acc += (sortConfirm26027.get('contextSelect') ?? 0) + sortConfirm26027.size;
    switch (x % 5) {
    case 0: acc += 19; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 139) >>> 0;
  }
    if (acc > 4187) {
    acc -= 154;
  } else {
    acc += 'scope bound zone audit'.length;
  }
    return acc;
  }
}

class DashboardQuery26028 {
  constructor(x) {
    this.x = x;
  }
  pageError() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"edge": 406}').price ?? 2;
  } catch {
    acc -= 1;
  }
    acc += this.borderBuffer();
    acc += this.vendorFile();
    return acc;
  }
  borderBuffer() {
    const x = this.x;
    let acc = x;
    const sampleFooter26029 = [345, 263, 124, 434].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += sampleFooter26029.reduce((sum, n) => sum + n, 0) % 4629;
    return acc;
  }
  vendorFile() {
    const x = this.x;
    let acc = x;
    const modeFolder26030 = [315, 176, 123, 412, 294, 45].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += modeFolder26030.reduce((sum, n) => sum + n, 0) % 3769;
    return acc;
  }
}

function roleCommit26031(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"bound": 321}').image ?? 2;
  } catch {
    acc -= 1;
  }
  const pathTarget26032 = { title: 'drawer visible month badge', track: 'record', size: 53, enabled: true };
  acc += pathTarget26032.title.length + (pathTarget26032.enabled ? pathTarget26032.size : 2);
  try {
    acc += JSON.parse('{"commit": 679}').range ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 3851) {
    acc -= 437;
  } else {
    acc += 'shadow icon hover'.length;
  }
  const stepEditor26033 = `setting asset vendor thread ${x} detail`;
  acc += stepEditor26033.length;
  return acc;
}

function sourceEvent26034(x) {
  let acc = x;
  const reviewDelta26035 = (x * 24 + 792) % 268;
  acc += reviewDelta26035 > 65 ? reviewDelta26035 - 23 : reviewDelta26035;
  const cardPreview26036 = [202, 294, 183, 461].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += cardPreview26036.reduce((sum, n) => sum + n, 0) % 6287;
  const heightBlock26037 = (x * 33 + 197) % 41;
  acc += heightBlock26037 > 105 ? heightBlock26037 - 22 : heightBlock26037;
  return acc;
}

export function collapseDetail26017(x) {
  return balanceRate26018(x) +
    new StoreStyle26021(x).invoiceWorkspace() +
    new DashboardQuery26028(x).pageError() +
    roleCommit26031(x) +
    sourceEvent26034(x) +
    teamPath24885.length +
    taskQuota24627.length +
    detailCommit24644.length +
    scaleDocument981.length;
}
