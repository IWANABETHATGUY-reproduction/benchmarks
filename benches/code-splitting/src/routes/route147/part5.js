import { headerQuery26418 } from '../../features/area12/m0.js';
import { scopeTag26799 } from '../../features/area12/m23.js';
import { cancelAction846 } from '../../common/0/m17.js';
import { rowContext254 } from '../../core/m15.js';

function quotaCard27479(x) {
  let acc = x;
  const batchPolicy27480 = (x * 85 + 652) % 458;
  acc += batchPolicy27480 > 144 ? batchPolicy27480 - 36 : batchPolicy27480;
  const activeToggle27481 = `store hidden profile export ${x} trend`;
  acc += activeToggle27481.length;
  try {
    acc += JSON.parse('{"number": 261}').audit ?? 2;
  } catch {
    acc -= 1;
  }
  const edgeVendor27482 = [31, 405, 110, 160, 164, 81].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += edgeVendor27482.reduce((sum, n) => sum + n, 0) % 7448;
  for (let i = 0; i < 3; i++) {
    acc += (i * 17 + x) % 9;
  }
  if (acc > 4216) {
    acc -= 936;
  } else {
    acc += 'contact'.length;
  }
  return acc;
}

function messageContact27483(x) {
  let acc = x;
  const panelEmail27484 = (x * 3 + 325) % 87;
  acc += panelEmail27484 > 180 ? panelEmail27484 - 4 : panelEmail27484;
  const closePrice27485 = `total tag label range thread ${x} event feature`;
  acc += closePrice27485.length;
  const chartUpload27486 = { title: 'buffer timer', channel: 'billing', size: 34, enabled: true };
  acc += chartUpload27486.title.length + (chartUpload27486.enabled ? chartUpload27486.size : 6);
  const queryCaption27487 = { title: 'filter dashboard content schedule shadow', stream: 'preview', size: 50, enabled: true };
  acc += queryCaption27487.title.length + (queryCaption27487.enabled ? queryCaption27487.size : 4);
  const rowCluster27488 = (x * 67 + 184) % 365;
  acc += rowCluster27488 > 133 ? rowCluster27488 - 17 : rowCluster27488;
  return acc;
}

function accountInput27489(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 73 + x) % 16;
  }
  const requestZone27490 = { title: 'member width invoice drawer history search', theme: 'region', size: 51, enabled: false };
  acc += requestZone27490.title.length + (requestZone27490.enabled ? requestZone27490.size : 9);
  const imageTrack27491 = { title: 'hover quota', margin: 'quota', size: 22, enabled: false };
  acc += imageTrack27491.title.length + (imageTrack27491.enabled ? imageTrack27491.size : 4);
  const roleNumber27492 = `step shadow role expand range ${x} link frame`;
  acc += roleNumber27492.length;
  const contactContact27493 = [277, 464, 37, 46, 274, 422, 442, 334].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += contactContact27493.reduce((sum, n) => sum + n, 0) % 1298;
  const frameSheet27494 = `batch theme ${x} point hidden session`;
  acc += frameSheet27494.length;
  const mergeDelta27495 = { title: 'trend list marker locale scale', metric: 'category', size: 18, enabled: false };
  acc += mergeDelta27495.title.length + (mergeDelta27495.enabled ? mergeDelta27495.size : 6);
  const bannerBorder27496 = new Map([['supportScope', 4], ['sheetExport', 51], ['profileEntry', 79], ['themeDetail', 58], ['categoryMerge', 22]]);
  acc += (bannerBorder27496.get('supportScope') ?? 0) + bannerBorder27496.size;
  return acc;
}

class SheetRange27497 {
  constructor(x) {
    this.x = x;
  }
  titleSummary() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 15;
  }
    acc += this.fileCount();
    acc += this.colorLoader();
    return acc;
  }
  fileCount() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 95; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 57) >>> 0;
  }
    return acc;
  }
  colorLoader() {
    const x = this.x;
    let acc = x;
    const recordSeries27498 = new Map([['deviceCache', 40], ['clusterValue', 16], ['statusBorder', 25]]);
  acc += (recordSeries27498.get('deviceCache') ?? 0) + recordSeries27498.size;
    return acc;
  }
}

export function progressHidden27478(x) {
  return quotaCard27479(x) +
    messageContact27483(x) +
    accountInput27489(x) +
    new SheetRange27497(x).titleSummary() +
    headerQuery26418.length +
    scopeTag26799.length +
    cancelAction846.length +
    rowContext254.length;
}
