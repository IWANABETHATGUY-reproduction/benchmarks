import { localeModal10449 } from './part4.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { orderIndex8939 } from '../../features/area2/m3.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { modalList805 } from '../../common/0/m14.js';

function labelRate10459(x) {
  let acc = x;
  const panelTrack10460 = (x * 8 + 626) % 73;
  acc += panelTrack10460 > 51 ? panelTrack10460 - 6 : panelTrack10460;
  const historyUpdate10461 = { title: 'summary marker focus position scope check', group: 'rule', size: 64, enabled: true };
  acc += historyUpdate10461.title.length + (historyUpdate10461.enabled ? historyUpdate10461.size : 1);
  const searchHidden10462 = (x * 27 + 797) % 138;
  acc += searchHidden10462 > 155 ? searchHidden10462 - 3 : searchHidden10462;
  return acc;
}

function flagPopup10463(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 183) >>> 0;
  }
  const dashboardContent10464 = new Map([['deviceBalance', 97], ['detailDialog', 27], ['draftVisible', 97], ['emailPreview', 84], ['updateEmail', 31]]);
  acc += (dashboardContent10464.get('deviceBalance') ?? 0) + dashboardContent10464.size;
  const reviewAmount10465 = (x * 46 + 113) % 470;
  acc += reviewAmount10465 > 118 ? reviewAmount10465 - 3 : reviewAmount10465;
  const queryCount10466 = new Map([['customerVendor', 3], ['contactAddress', 47]]);
  acc += (queryCount10466.get('customerVendor') ?? 0) + queryCount10466.size;
  const offsetTotal10467 = new Map([['editorPadding', 89], ['sheetStatus', 56], ['requestRule', 21], ['screenBlock', 81]]);
  acc += (offsetTotal10467.get('editorPadding') ?? 0) + offsetTotal10467.size;
  try {
    acc += JSON.parse('{"loader": 501}').quota ?? 9;
  } catch {
    acc -= 1;
  }
  const contactDraft10468 = new Map([['markerFlag', 30], ['layoutOwner', 72]]);
  acc += (contactDraft10468.get('markerFlag') ?? 0) + contactDraft10468.size;
  const modeScreen10469 = (x * 6 + 869) % 355;
  acc += modeScreen10469 > 13 ? modeScreen10469 - 34 : modeScreen10469;
  return acc;
}

class HeightFile10470 {
  constructor(x) {
    this.x = x;
  }
  clusterCell() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 46 + x) % 28;
  }
    acc += this.updateLink();
    acc += this.folderConfig();
    return acc;
  }
  updateLink() {
    const x = this.x;
    let acc = x;
    const batchOrder10471 = `ticket export ${x} owner zone month apply upload`;
  acc += batchOrder10471.length;
    return acc;
  }
  folderConfig() {
    const x = this.x;
    let acc = x;
    if (acc > 2068) {
    acc -= 782;
  } else {
    acc += 'context message asset'.length;
  }
    return acc;
  }
}

export function hiddenContact10458(x) {
  return labelRate10459(x) +
    flagPopup10463(x) +
    new HeightFile10470(x).clusterCell() +
    localeModal10449.length +
    displayBound8902.length +
    orderIndex8939.length +
    tagStore8868.length +
    modalList805.length;
}
