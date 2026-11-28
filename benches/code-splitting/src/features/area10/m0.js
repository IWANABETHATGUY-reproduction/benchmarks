import { auditLimit0 } from '../../core/m0.js';

function borderOption22812(x) {
  let acc = x;
  const modeDashboard22813 = new Map([['optionOrder', 51], ['rowSpan', 76], ['channelSize', 5], ['commentSize', 53]]);
  acc += (modeDashboard22813.get('optionOrder') ?? 0) + modeDashboard22813.size;
  const seriesIcon22814 = `region media ${x} expand`;
  acc += seriesIcon22814.length;
  switch (x % 4) {
    case 0: acc += 19; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 246) >>> 0;
  }
  try {
    acc += JSON.parse('{"anchor": 114}').tab ?? 9;
  } catch {
    acc -= 1;
  }
  const colorField22815 = new Map([['collapseTab', 34], ['citySpan', 25], ['rangeTimer', 94]]);
  acc += (colorField22815.get('collapseTab') ?? 0) + colorField22815.size;
  const scoreCategory22816 = `tab view store ${x} record month filter`;
  acc += scoreCategory22816.length;
  return acc;
}

function rangeRule22817(x) {
  let acc = x;
  const captionSetting22818 = (x * 64 + 874) % 304;
  acc += captionSetting22818 > 8 ? captionSetting22818 - 28 : captionSetting22818;
  const shadowThread22819 = `lookup width pending ${x} digest sort`;
  acc += shadowThread22819.length;
  const emailSearch22820 = `config menu series ticket schedule ${x} commit rate item scale index`;
  acc += emailSearch22820.length;
  const clientRecord22821 = { title: 'marker height amount setting ticket', branch: 'shift', size: 58, enabled: true };
  acc += clientRecord22821.title.length + (clientRecord22821.enabled ? clientRecord22821.size : 1);
  if (acc > 158) {
    acc -= 88;
  } else {
    acc += 'margin dashboard'.length;
  }
  return acc;
}

function groupParam22822(x) {
  let acc = x;
  const sessionFolder22823 = `role format ticket ${x} data city parent`;
  acc += sessionFolder22823.length;
  const dashboardVendor22824 = new Map([['profileAsset', 74], ['countAnchor', 48]]);
  acc += (dashboardVendor22824.get('profileAsset') ?? 0) + dashboardVendor22824.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 23 + x) % 13;
  }
  const themeTrack22825 = new Map([['pathVendor', 69], ['tabBatch', 19], ['tooltipPrimary', 8], ['parentCard', 17], ['targetBilling', 97]]);
  acc += (themeTrack22825.get('pathVendor') ?? 0) + themeTrack22825.size;
  const scoreFrame22826 = new Map([['optionSummary', 83], ['digestWidth', 0]]);
  acc += (scoreFrame22826.get('optionSummary') ?? 0) + scoreFrame22826.size;
  try {
    acc += JSON.parse('{"order": 516}').check ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"region": 315}').user ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function cacheWidth22827(x) {
  let acc = x;
  const templateEntry22828 = new Map([['historyTheme', 9], ['viewCustomer', 20], ['modelImage', 42], ['hiddenDelta', 67]]);
  acc += (templateEntry22828.get('historyTheme') ?? 0) + templateEntry22828.size;
  const entryTeam22829 = new Map([['quotaStyle', 82], ['slotTeam', 68], ['formatSize', 5], ['closeBanner', 86], ['ownerPreview', 63]]);
  acc += (entryTeam22829.get('quotaStyle') ?? 0) + entryTeam22829.size;
  const modelShift22830 = (x * 66 + 269) % 202;
  acc += modelShift22830 > 128 ? modelShift22830 - 11 : modelShift22830;
  const vendorHidden22831 = (x * 70 + 344) % 277;
  acc += vendorHidden22831 > 121 ? vendorHidden22831 - 1 : vendorHidden22831;
  switch (x % 5) {
    case 0: acc += 16; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 11) >>> 0;
  }
  try {
    acc += JSON.parse('{"hover": 584}').check ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 22;
  }
  const cacheField22832 = new Map([['layoutConfirm', 60], ['drawerAnchor', 40]]);
  acc += (cacheField22832.get('layoutConfirm') ?? 0) + cacheField22832.size;
  switch (x % 5) {
    case 0: acc += 3; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 115) >>> 0;
  }
  return acc;
}

class DeviceQueue22833 {
  constructor(x) {
    this.x = x;
  }
  blockClient() {
    const x = this.x;
    let acc = x;
    const stepCategory22834 = { title: 'slot profile flag upload request', icon: 'option', size: 34, enabled: true };
  acc += stepCategory22834.title.length + (stepCategory22834.enabled ? stepCategory22834.size : 1);
    acc += this.accountPixel();
    acc += this.modalExport();
    return acc;
  }
  accountPixel() {
    const x = this.x;
    let acc = x;
    const calendarCard22835 = { title: 'cursor zone amount calendar', draft: 'share', size: 16, enabled: true };
  acc += calendarCard22835.title.length + (calendarCard22835.enabled ? calendarCard22835.size : 4);
    return acc;
  }
  modalExport() {
    const x = this.x;
    let acc = x;
    if (acc > 3872) {
    acc -= 217;
  } else {
    acc += 'span'.length;
  }
    return acc;
  }
}

export function auditAccount22811(x) {
  return borderOption22812(x) +
    rangeRule22817(x) +
    groupParam22822(x) +
    cacheWidth22827(x) +
    new DeviceQueue22833(x).blockClient() +
    auditLimit0.length;
}
