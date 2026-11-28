import { auditLimit0 } from '../../core/m0.js';

class PickerIcon23387 {
  constructor(x) {
    this.x = x;
  }
  mergePlan() {
    const x = this.x;
    let acc = x;
    const routeRow23388 = new Map([['folderAccount', 22], ['localeData', 95], ['drawerProgress', 47], ['batchInvoice', 45]]);
  acc += (routeRow23388.get('folderAccount') ?? 0) + routeRow23388.size;
    const metricError23389 = [298, 79, 292, 461, 306, 50, 254, 357].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += metricError23389.reduce((sum, n) => sum + n, 0) % 7320;
    if (acc > 3080) {
    acc -= 785;
  } else {
    acc += 'contact block queue locale'.length;
  }
    const entryTab23390 = `period account message account batch ${x} title range draft margin`;
  acc += entryTab23390.length;
    if (acc > 3362) {
    acc -= 632;
  } else {
    acc += 'month page scale stream'.length;
  }
    const fileReview23391 = [440, 389, 110, 341].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += fileReview23391.reduce((sum, n) => sum + n, 0) % 6752;
    for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 11;
  }
    try {
    acc += JSON.parse('{"merge": 825}').value ?? 4;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

class ClientDialog23392 {
  constructor(x) {
    this.x = x;
  }
  sessionHeader() {
    const x = this.x;
    let acc = x;
    const primaryDigest23393 = [317, 255, 217].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += primaryDigest23393.reduce((sum, n) => sum + n, 0) % 7259;
    const pathLookup23394 = new Map([['lookupCollapse', 58], ['recordClient', 48], ['requestOffset', 23]]);
  acc += (pathLookup23394.get('lookupCollapse') ?? 0) + pathLookup23394.size;
    acc += this.themeCustomer();
    acc += this.threadConfig();
    return acc;
  }
  themeCustomer() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 20 + x) % 22;
  }
    const loaderContent23395 = { title: 'expand theme store table', search: 'issue', size: 31, enabled: false };
  acc += loaderContent23395.title.length + (loaderContent23395.enabled ? loaderContent23395.size : 2);
    return acc;
  }
  threadConfig() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 78; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 160) >>> 0;
  }
    const cardUser23396 = new Map([['calendarHover', 74], ['deltaSpan', 12]]);
  acc += (cardUser23396.get('calendarHover') ?? 0) + cardUser23396.size;
    return acc;
  }
}

class ErrorBorder23397 {
  constructor(x) {
    this.x = x;
  }
  badgeTarget() {
    const x = this.x;
    let acc = x;
    const panelTask23398 = { title: 'cart role target plan group price', account: 'owner', size: 5, enabled: true };
  acc += panelTask23398.title.length + (panelTask23398.enabled ? panelTask23398.size : 2);
    acc += this.summaryModal();
    acc += this.groupTheme();
    return acc;
  }
  summaryModal() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 66; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 44) >>> 0;
  }
    return acc;
  }
  groupTheme() {
    const x = this.x;
    let acc = x;
    const bannerChild23399 = `total ${x} share column cell`;
  acc += bannerChild23399.length;
    return acc;
  }
}

function planPreview23400(x) {
  let acc = x;
  const sourceVisible23401 = { title: 'commit screen tag list', cursor: 'image', size: 25, enabled: true };
  acc += sourceVisible23401.title.length + (sourceVisible23401.enabled ? sourceVisible23401.size : 2);
  switch (x % 3) {
    case 0: acc += 15; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 119) >>> 0;
  }
  const resultPath23402 = { title: 'tooltip code handle project delta range', model: 'record', size: 25, enabled: false };
  acc += resultPath23402.title.length + (resultPath23402.enabled ? resultPath23402.size : 8);
  return acc;
}

export function inputScreen23386(x) {
  return new PickerIcon23387(x).mergePlan() +
    new ClientDialog23392(x).sessionHeader() +
    new ErrorBorder23397(x).badgeTarget() +
    planPreview23400(x) +
    auditLimit0.length;
}
