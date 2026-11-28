import { statusToken6432 } from './part5.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { groupSheet5463 } from '../../features/area0/m8.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { customerContact1257 } from '../../common/0/m47.js';

class PageMedia6446 {
  constructor(x) {
    this.x = x;
  }
  sizeTeam() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"shadow": 158}').period ?? 2;
  } catch {
    acc -= 1;
  }
    if (acc > 2779) {
    acc -= 341;
  } else {
    acc += 'group page padding report'.length;
  }
    acc += this.itemImage();
    return acc;
  }
  itemImage() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 9;
  }
    const supportScope6447 = new Map([['displaySize', 96], ['sortPending', 39]]);
  acc += (supportScope6447.get('displaySize') ?? 0) + supportScope6447.size;
    return acc;
  }
}

function supportFile6448(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"invoice": 338}').span ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 18;
  }
  const panelPage6449 = `offset result debounce flag review ${x} zone`;
  acc += panelPage6449.length;
  const themePrimary6450 = [325, 34, 287, 247, 316, 251, 425, 298].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += themePrimary6450.reduce((sum, n) => sum + n, 0) % 8180;
  if (acc > 2547) {
    acc -= 699;
  } else {
    acc += 'group'.length;
  }
  const metricActive6451 = [124, 141, 109, 338, 477, 8, 227].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += metricActive6451.reduce((sum, n) => sum + n, 0) % 2700;
  const emailBilling6452 = new Map([['mediaFocus', 37], ['exportMetric', 67], ['hiddenParent', 53]]);
  acc += (emailBilling6452.get('mediaFocus') ?? 0) + emailBilling6452.size;
  const debounceWindow6453 = { title: 'tab setting vendor address source', plan: 'contact', size: 2, enabled: false };
  acc += debounceWindow6453.title.length + (debounceWindow6453.enabled ? debounceWindow6453.size : 7);
  switch (x % 4) {
    case 0: acc += 8; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 156) >>> 0;
  }
  return acc;
}

function requestSlot6454(x) {
  let acc = x;
  const cityContact6455 = { title: 'update theme banner series', input: 'child', size: 25, enabled: true };
  acc += cityContact6455.title.length + (cityContact6455.enabled ? cityContact6455.size : 3);
  const auditCheck6456 = { title: 'marker delete shift caption', display: 'version', size: 23, enabled: true };
  acc += auditCheck6456.title.length + (auditCheck6456.enabled ? auditCheck6456.size : 1);
  const shiftCode6457 = [156, 309, 284, 193, 465, 30].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += shiftCode6457.reduce((sum, n) => sum + n, 0) % 8512;
  switch (x % 5) {
    case 0: acc += 27; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  const modalRow6458 = `action track ${x} profile cache`;
  acc += modalRow6458.length;
  return acc;
}

function groupIndex6459(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"popup": 960}').policy ?? 6;
  } catch {
    acc -= 1;
  }
  const teamIssue6460 = new Map([['workspaceHeight', 18], ['amountMetric', 30], ['modeActive', 53], ['orderCategory', 41], ['cacheFilter', 44]]);
  acc += (teamIssue6460.get('workspaceHeight') ?? 0) + teamIssue6460.size;
  const paymentProject6461 = (x * 77 + 407) % 460;
  acc += paymentProject6461 > 75 ? paymentProject6461 - 32 : paymentProject6461;
  const ticketQuery6462 = (x * 47 + 213) % 54;
  acc += ticketQuery6462 > 152 ? ticketQuery6462 - 22 : ticketQuery6462;
  return acc;
}

export function priceStatus6445(x) {
  return new PageMedia6446(x).sizeTeam() +
    supportFile6448(x) +
    requestSlot6454(x) +
    groupIndex6459(x) +
    statusToken6432.length +
    featureHistory5386.length +
    groupSheet5463.length +
    metricInput5399.length +
    customerContact1257.length;
}
