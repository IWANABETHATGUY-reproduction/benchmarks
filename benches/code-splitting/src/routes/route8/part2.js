import { paddingCancel7034 } from './part3.js';
import { emailNotice5646 } from '../../features/area0/m19.js';
import { modelLink5437 } from '../../features/area0/m7.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { captionLookup5553 } from '../../features/area0/m14.js';
import { cartCategory631 } from '../../common/0/m0.js';

class TooltipEntry7046 {
  constructor(x) {
    this.x = x;
  }
  modelTeam() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"picker": 163}').offset ?? 7;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"comment": 359}').header ?? 3;
  } catch {
    acc -= 1;
  }
    acc += this.assetFile();
    acc += this.closeOffset();
    return acc;
  }
  assetFile() {
    const x = this.x;
    let acc = x;
    const closeEmail7047 = (x * 46 + 669) % 305;
  acc += closeEmail7047 > 16 ? closeEmail7047 - 26 : closeEmail7047;
    try {
    acc += JSON.parse('{"thread": 89}').payment ?? 4;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  closeOffset() {
    const x = this.x;
    let acc = x;
    const seriesConfirm7048 = (x * 68 + 385) % 399;
  acc += seriesConfirm7048 > 61 ? seriesConfirm7048 - 16 : seriesConfirm7048;
    const styleRow7049 = (x * 38 + 338) % 277;
  acc += styleRow7049 > 88 ? styleRow7049 - 8 : styleRow7049;
    return acc;
  }
}

function frameAsset7050(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 16;
  }
  switch (x % 4) {
    case 0: acc += 63; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 76) >>> 0;
  }
  if (acc > 458) {
    acc -= 408;
  } else {
    acc += 'flag sort size update'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 30 + x) % 31;
  }
  return acc;
}

function stepUpdate7051(x) {
  let acc = x;
  const sizeQueue7052 = { title: 'margin field', tooltip: 'notice', size: 50, enabled: false };
  acc += sizeQueue7052.title.length + (sizeQueue7052.enabled ? sizeQueue7052.size : 1);
  const contactTooltip7053 = { title: 'loader quota', timer: 'region', size: 49, enabled: false };
  acc += contactTooltip7053.title.length + (contactTooltip7053.enabled ? contactTooltip7053.size : 6);
  for (let i = 0; i < 3; i++) {
    acc += (i * 72 + x) % 14;
  }
  const workspaceSection7054 = new Map([['captionModel', 26], ['fieldBilling', 92], ['buttonCaption', 74], ['modelRegion', 56]]);
  acc += (workspaceSection7054.get('captionModel') ?? 0) + workspaceSection7054.size;
  return acc;
}

function documentShadow7055(x) {
  let acc = x;
  const offsetFeature7056 = (x * 93 + 707) % 171;
  acc += offsetFeature7056 > 168 ? offsetFeature7056 - 17 : offsetFeature7056;
  const regionClient7057 = `total focus order locale ${x} item model`;
  acc += regionClient7057.length;
  return acc;
}

export function cityVendor7045(x) {
  return new TooltipEntry7046(x).modelTeam() +
    frameAsset7050(x) +
    stepUpdate7051(x) +
    documentShadow7055(x) +
    paddingCancel7034.length +
    emailNotice5646.length +
    modelLink5437.length +
    featureHistory5386.length +
    captionLookup5553.length +
    cartCategory631.length;
}
