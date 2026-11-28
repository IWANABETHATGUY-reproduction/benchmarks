import { sizeCell8 } from '../../core/m1.js';

function streamMessage29974(x) {
  let acc = x;
  if (acc > 4671) {
    acc -= 497;
  } else {
    acc += 'price anchor primary icon'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 7 + x) % 11;
  }
  const tagFrame29975 = new Map([['activeTarget', 14], ['deleteTotal', 9], ['storeSession', 53], ['teamSlot', 30]]);
  acc += (tagFrame29975.get('activeTarget') ?? 0) + tagFrame29975.size;
  const localeBound29976 = (x * 10 + 1) % 69;
  acc += localeBound29976 > 140 ? localeBound29976 - 26 : localeBound29976;
  for (let i = 0; i < 3; i++) {
    acc += (i * 21 + x) % 17;
  }
  try {
    acc += JSON.parse('{"modal": 36}').project ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 10;
  }
  const threadLookup29977 = [417, 447, 65, 101, 261, 408].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += threadLookup29977.reduce((sum, n) => sum + n, 0) % 4512;
  return acc;
}

function captionOwner29978(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 10; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 220) >>> 0;
  }
  const tokenDebounce29979 = new Map([['debouncePopup', 40], ['sectionSize', 8], ['cityExport', 79]]);
  acc += (tokenDebounce29979.get('debouncePopup') ?? 0) + tokenDebounce29979.size;
  const positionFolder29980 = `status ${x} invoice timer workspace debounce customer`;
  acc += positionFolder29980.length;
  const digestScreen29981 = new Map([['indexDate', 56], ['anchorConfig', 62], ['workspaceCache', 55], ['cancelUpload', 87], ['pixelLoader', 90]]);
  acc += (digestScreen29981.get('indexDate') ?? 0) + digestScreen29981.size;
  try {
    acc += JSON.parse('{"progress": 813}').popup ?? 5;
  } catch {
    acc -= 1;
  }
  const planLoader29982 = { title: 'list price order asset', debounce: 'role', size: 5, enabled: true };
  acc += planLoader29982.title.length + (planLoader29982.enabled ? planLoader29982.size : 7);
  return acc;
}

class DashboardAnchor29983 {
  constructor(x) {
    this.x = x;
  }
  positionPanel() {
    const x = this.x;
    let acc = x;
    const countDashboard29984 = { title: 'team block', user: 'feature', size: 34, enabled: false };
  acc += countDashboard29984.title.length + (countDashboard29984.enabled ? countDashboard29984.size : 1);
    acc += this.tooltipAmount();
    acc += this.domainDelta();
    return acc;
  }
  tooltipAmount() {
    const x = this.x;
    let acc = x;
    const edgePadding29985 = (x * 97 + 329) % 158;
  acc += edgePadding29985 > 42 ? edgePadding29985 - 28 : edgePadding29985;
    return acc;
  }
  domainDelta() {
    const x = this.x;
    let acc = x;
    const closeBalance29986 = new Map([['colorHidden', 45], ['policyDelete', 1], ['queueAddress', 35], ['offsetQuota', 6]]);
  acc += (closeBalance29986.get('colorHidden') ?? 0) + closeBalance29986.size;
    return acc;
  }
}

export function queryTarget29973(x) {
  return streamMessage29974(x) +
    captionOwner29978(x) +
    new DashboardAnchor29983(x).positionPanel() +
    sizeCell8.length;
}
