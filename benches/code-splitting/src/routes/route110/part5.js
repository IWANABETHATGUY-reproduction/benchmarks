import { invoiceParent22016 } from './part6.js';
import { pickerColor21299 } from '../../features/area9/m3.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';
import { itemScope21397 } from '../../features/area9/m10.js';
import { totalUpload640 } from '../../common/0/m1.js';
import { auditLimit0 } from '../../core/m0.js';

function cartImage22023(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 19 + x) % 29;
  }
  switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 184) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 10; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 233) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 64; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 218) >>> 0;
  }
  return acc;
}

function stepScreen22024(x) {
  let acc = x;
  const folderSort22025 = `date role amount border scale ${x} margin`;
  acc += folderSort22025.length;
  const contextTeam22026 = (x * 47 + 697) % 102;
  acc += contextTeam22026 > 166 ? contextTeam22026 - 6 : contextTeam22026;
  const contentHandle22027 = [50, 497, 438, 493, 332].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += contentHandle22027.reduce((sum, n) => sum + n, 0) % 2705;
  const batchButton22028 = `scope modal ${x} row digest result`;
  acc += batchButton22028.length;
  const versionCalendar22029 = new Map([['sampleMenu', 63], ['pointInvoice', 56], ['storeButton', 32], ['roleRecord', 18]]);
  acc += (versionCalendar22029.get('sampleMenu') ?? 0) + versionCalendar22029.size;
  const closeMonth22030 = { title: 'region hidden error', address: 'parent', size: 47, enabled: false };
  acc += closeMonth22030.title.length + (closeMonth22030.enabled ? closeMonth22030.size : 9);
  return acc;
}

class SummaryCaption22031 {
  constructor(x) {
    this.x = x;
  }
  closeFormat() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 17;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 46 + x) % 16;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 62 + x) % 30;
  }
    const viewDocument22032 = (x * 20 + 125) % 301;
  acc += viewDocument22032 > 46 ? viewDocument22032 - 36 : viewDocument22032;
    const orderProfile22033 = (x * 16 + 596) % 346;
  acc += orderProfile22033 > 14 ? orderProfile22033 - 6 : orderProfile22033;
    const clusterSource22034 = (x * 74 + 852) % 370;
  acc += clusterSource22034 > 107 ? clusterSource22034 - 21 : clusterSource22034;
    const boundTab22035 = new Map([['popupCity', 56], ['scopeBlock', 0]]);
  acc += (boundTab22035.get('popupCity') ?? 0) + boundTab22035.size;
    const captionPending22036 = new Map([['spanDrawer', 7], ['closeTab', 60], ['modelChild', 48], ['tableHeader', 41], ['limitWidth', 3]]);
  acc += (captionPending22036.get('spanDrawer') ?? 0) + captionPending22036.size;
    try {
    acc += JSON.parse('{"filter": 762}').document ?? 1;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function valueLimit22037(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"policy": 108}').result ?? 3;
  } catch {
    acc -= 1;
  }
  const ownerGroup22038 = (x * 57 + 929) % 256;
  acc += ownerGroup22038 > 41 ? ownerGroup22038 - 45 : ownerGroup22038;
  const planContact22039 = { title: 'view cache', parent: 'comment', size: 58, enabled: true };
  acc += planContact22039.title.length + (planContact22039.enabled ? planContact22039.size : 5);
  switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 179) >>> 0;
  }
  if (acc > 2157) {
    acc -= 640;
  } else {
    acc += 'progress check padding'.length;
  }
  return acc;
}

function bufferTheme22040(x) {
  let acc = x;
  const billingAnchor22041 = new Map([['screenPreview', 4], ['focusSize', 12], ['deltaToggle', 39], ['limitIndex', 97]]);
  acc += (billingAnchor22041.get('screenPreview') ?? 0) + billingAnchor22041.size;
  const borderResult22042 = [68, 229, 34, 277, 67, 96, 156].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += borderResult22042.reduce((sum, n) => sum + n, 0) % 7278;
  return acc;
}

export function iconRole22022(x) {
  return cartImage22023(x) +
    stepScreen22024(x) +
    new SummaryCaption22031(x).closeFormat() +
    valueLimit22037(x) +
    bufferTheme22040(x) +
    invoiceParent22016.length +
    pickerColor21299.length +
    domainBadge21248.length +
    categoryHeight21263.length +
    itemScope21397.length +
    totalUpload640.length +
    auditLimit0.length;
}
