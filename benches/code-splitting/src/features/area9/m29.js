import { trackShift21598 } from './m24.js';
import { historyRange448 } from '../../core/m29.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

function contentUpdate21656(x) {
  let acc = x;
  const tagDelta21657 = { title: 'option route delta field', banner: 'width', size: 26, enabled: true };
  acc += tagDelta21657.title.length + (tagDelta21657.enabled ? tagDelta21657.size : 6);
  const supportBatch21658 = `limit visible number ${x} padding toggle primary`;
  acc += supportBatch21658.length;
  const rateCategory21659 = (x * 63 + 276) % 272;
  acc += rateCategory21659 > 159 ? rateCategory21659 - 28 : rateCategory21659;
  const drawerLookup21660 = [479, 101, 471, 405, 301, 359, 193, 292].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += drawerLookup21660.reduce((sum, n) => sum + n, 0) % 660;
  return acc;
}

function menuTrend21661(x) {
  let acc = x;
  const summaryPanel21662 = [41, 13, 413, 9, 93, 208, 207].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += summaryPanel21662.reduce((sum, n) => sum + n, 0) % 8615;
  for (let i = 0; i < 3; i++) {
    acc += (i * 46 + x) % 7;
  }
  const heightContact21663 = new Map([['folderCache', 62], ['confirmTrack', 1], ['detailPayment', 81], ['frameDebounce', 95], ['recordSearch', 39]]);
  acc += (heightContact21663.get('folderCache') ?? 0) + heightContact21663.size;
  if (acc > 1672) {
    acc -= 722;
  } else {
    acc += 'style result issue request'.length;
  }
  const deleteAsset21664 = new Map([['bannerRoute', 33], ['hiddenSheet', 74]]);
  acc += (deleteAsset21664.get('bannerRoute') ?? 0) + deleteAsset21664.size;
  const vendorField21665 = (x * 20 + 616) % 24;
  acc += vendorField21665 > 6 ? vendorField21665 - 44 : vendorField21665;
  return acc;
}

class ExpandOption21666 {
  constructor(x) {
    this.x = x;
  }
  assetFlag() {
    const x = this.x;
    let acc = x;
    const headerComment21667 = [367, 164, 103, 437, 13, 369, 272].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += headerComment21667.reduce((sum, n) => sum + n, 0) % 3259;
    for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 10;
  }
    acc += this.windowTeam();
    acc += this.shiftPath();
    return acc;
  }
  windowTeam() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 10 + x) % 31;
  }
    const filterSort21668 = (x * 13 + 339) % 73;
  acc += filterSort21668 > 177 ? filterSort21668 - 4 : filterSort21668;
    return acc;
  }
  shiftPath() {
    const x = this.x;
    let acc = x;
    if (acc > 3241) {
    acc -= 834;
  } else {
    acc += 'plan'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 33 + x) % 29;
  }
    return acc;
  }
}

function popupStyle21669(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 24 + x) % 21;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 63 + x) % 21;
  }
  return acc;
}

export function paramEvent21655(x) {
  return contentUpdate21656(x) +
    menuTrend21661(x) +
    new ExpandOption21666(x).assetFlag() +
    popupStyle21669(x) +
    trackShift21598.length +
    historyRange448.length +
    buttonUpdate653.length;
}
