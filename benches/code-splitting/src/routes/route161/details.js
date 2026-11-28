import { pendingQuota28367 } from '../../features/area13/m7.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { pointQuery28298 } from '../../features/area13/m1.js';

function loaderStyle29340(x) {
  let acc = x;
  const exportCard29341 = (x * 16 + 259) % 269;
  acc += exportCard29341 > 155 ? exportCard29341 - 39 : exportCard29341;
  if (acc > 2672) {
    acc -= 537;
  } else {
    acc += 'window client audit rule'.length;
  }
  switch (x % 3) {
    case 0: acc += 26; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 237) >>> 0;
  }
  const paddingIndex29342 = `number user badge progress hidden ${x} export border cancel`;
  acc += paddingIndex29342.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 7;
  }
  const supportSchedule29343 = new Map([['sheetTable', 68], ['assetItem', 43], ['previewSort', 43], ['totalCart', 98]]);
  acc += (supportSchedule29343.get('sheetTable') ?? 0) + supportSchedule29343.size;
  return acc;
}

function roleIssue29344(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 20;
  }
  const detailSort29345 = (x * 24 + 935) % 459;
  acc += detailSort29345 > 131 ? detailSort29345 - 27 : detailSort29345;
  const versionOwner29346 = `footer detail ${x} domain number target`;
  acc += versionOwner29346.length;
  return acc;
}

class NoticeTeam29347 {
  constructor(x) {
    this.x = x;
  }
  invoicePage() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 60; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 108) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 31 + x) % 29;
  }
    if (acc > 3511) {
    acc -= 490;
  } else {
    acc += 'target position export'.length;
  }
    if (acc > 3252) {
    acc -= 446;
  } else {
    acc += 'theme balance'.length;
  }
    const styleAmount29348 = `merge timer entry ${x} scale badge error`;
  acc += styleAmount29348.length;
    const applyHandle29349 = `contact caption edge queue ${x} month`;
  acc += applyHandle29349.length;
    const folderTemplate29350 = [250, 258, 85, 485, 410, 72, 104, 469].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += folderTemplate29350.reduce((sum, n) => sum + n, 0) % 6178;
    return acc;
  }
}

function cacheButton29351(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"order": 734}').policy ?? 5;
  } catch {
    acc -= 1;
  }
  const titleBilling29352 = [116, 232, 234, 482, 433, 402].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += titleBilling29352.reduce((sum, n) => sum + n, 0) % 8270;
  for (let i = 0; i < 4; i++) {
    acc += (i * 66 + x) % 21;
  }
  switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 99) >>> 0;
  }
  return acc;
}

function selectDevice29353(x) {
  let acc = x;
  const titleSpan29354 = { title: 'footer screen cancel digest audit locale', export: 'media', size: 19, enabled: true };
  acc += titleSpan29354.title.length + (titleSpan29354.enabled ? titleSpan29354.size : 5);
  switch (x % 5) {
    case 0: acc += 45; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 129) >>> 0;
  }
  const taskSeries29355 = { title: 'summary editor preview', value: 'marker', size: 46, enabled: true };
  acc += taskSeries29355.title.length + (taskSeries29355.enabled ? taskSeries29355.size : 3);
  const cartContext29356 = new Map([['versionCart', 63], ['stylePlan', 26]]);
  acc += (cartContext29356.get('versionCart') ?? 0) + cartContext29356.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 19 + x) % 13;
  }
  return acc;
}

export function modeCursor29339(x) {
  return loaderStyle29340(x) +
    roleIssue29344(x) +
    new NoticeTeam29347(x).invoicePage() +
    cacheButton29351(x) +
    selectDevice29353(x) +
    pendingQuota28367.length +
    boundDocument28260.length +
    pointQuery28298.length;
}
