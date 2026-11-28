import { configShadow28911 } from './part1.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { supportTab28506 } from '../../features/area13/m16.js';
import { screenAnchor645 } from '../../common/0/m2.js';
import { expandFeature24 } from '../../core/m2.js';

class MediaMarker28952 {
  constructor(x) {
    this.x = x;
  }
  queueCart() {
    const x = this.x;
    let acc = x;
    const recordDomain28953 = new Map([['reviewPeriod', 80], ['sizeDelete', 94], ['vendorEntry', 23], ['supportRange', 74], ['batchVendor', 51]]);
  acc += (recordDomain28953.get('reviewPeriod') ?? 0) + recordDomain28953.size;
    const linkPicker28954 = (x * 31 + 340) % 395;
  acc += linkPicker28954 > 131 ? linkPicker28954 - 45 : linkPicker28954;
    const calendarHandle28955 = [155, 487, 124, 450, 439, 116, 111, 392].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += calendarHandle28955.reduce((sum, n) => sum + n, 0) % 9751;
    const clusterOrder28956 = { title: 'route hover dialog query', trend: 'stream', size: 60, enabled: false };
  acc += clusterOrder28956.title.length + (clusterOrder28956.enabled ? clusterOrder28956.size : 7);
    const trackRule28957 = [154, 245, 477, 264, 411, 495, 204].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += trackRule28957.reduce((sum, n) => sum + n, 0) % 6852;
    const handlePrice28958 = { title: 'region schedule', setting: 'footer', size: 7, enabled: true };
  acc += handlePrice28958.title.length + (handlePrice28958.enabled ? handlePrice28958.size : 4);
    if (acc > 389) {
    acc -= 391;
  } else {
    acc += 'mode status support'.length;
  }
    const modalVersion28959 = [86, 294, 90, 73, 138].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += modalVersion28959.reduce((sum, n) => sum + n, 0) % 8873;
    for (let i = 0; i < 2; i++) {
    acc += (i * 7 + x) % 25;
  }
    return acc;
  }
}

class FolderEdge28960 {
  constructor(x) {
    this.x = x;
  }
  contactScale() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"border": 260}').draft ?? 3;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 76 + x) % 15;
  }
    acc += this.modelFeature();
    return acc;
  }
  modelFeature() {
    const x = this.x;
    let acc = x;
    const dashboardTemplate28961 = [485, 311, 147, 289].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += dashboardTemplate28961.reduce((sum, n) => sum + n, 0) % 5498;
    const updateCode28962 = (x * 36 + 125) % 69;
  acc += updateCode28962 > 181 ? updateCode28962 - 34 : updateCode28962;
    return acc;
  }
}

function closeTask28963(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 47; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 175) >>> 0;
  }
  const borderWidth28964 = { title: 'zone review anchor', locale: 'code', size: 44, enabled: true };
  acc += borderWidth28964.title.length + (borderWidth28964.enabled ? borderWidth28964.size : 3);
  switch (x % 4) {
    case 0: acc += 91; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 2) >>> 0;
  }
  const sampleClose28965 = new Map([['sortInvoice', 24], ['hoverScope', 3], ['cartConfig', 60], ['buttonAsset', 92], ['entryEmail', 38]]);
  acc += (sampleClose28965.get('sortInvoice') ?? 0) + sampleClose28965.size;
  const childScope28966 = new Map([['assetCity', 6], ['detailSheet', 20], ['pageScope', 11]]);
  acc += (childScope28966.get('assetCity') ?? 0) + childScope28966.size;
  const parentExport28967 = { title: 'merge data preview summary', context: 'section', size: 2, enabled: true };
  acc += parentExport28967.title.length + (parentExport28967.enabled ? parentExport28967.size : 1);
  const teamScore28968 = [196, 313, 221, 449].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += teamScore28968.reduce((sum, n) => sum + n, 0) % 6303;
  return acc;
}

export function streamSearch28951(x) {
  return new MediaMarker28952(x).queueCart() +
    new FolderEdge28960(x).contactScale() +
    closeTask28963(x) +
    configShadow28911.length +
    boundDocument28260.length +
    supportTab28506.length +
    screenAnchor645.length +
    expandFeature24.length;
}
