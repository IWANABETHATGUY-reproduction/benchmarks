import { tagStore8868 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function badgeExport9565(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 33; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 116) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 7;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 29;
  }
  switch (x % 3) {
    case 0: acc += 20; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 150) >>> 0;
  }
  try {
    acc += JSON.parse('{"report": 457}').chart ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function pathImage9566(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 31;
  }
  try {
    acc += JSON.parse('{"filter": 156}').frame ?? 3;
  } catch {
    acc -= 1;
  }
  const recordRange9567 = new Map([['timerEdge', 80], ['customerButton', 57], ['dashboardActive', 57]]);
  acc += (recordRange9567.get('timerEdge') ?? 0) + recordRange9567.size;
  return acc;
}

function requestPreview9568(x) {
  let acc = x;
  const sessionContent9569 = (x * 52 + 180) % 472;
  acc += sessionContent9569 > 22 ? sessionContent9569 - 2 : sessionContent9569;
  for (let i = 0; i < 4; i++) {
    acc += (i * 54 + x) % 27;
  }
  const applyModel9570 = new Map([['settingTag', 6], ['memberFooter', 77], ['reportSetting', 84], ['progressMenu', 90]]);
  acc += (applyModel9570.get('settingTag') ?? 0) + applyModel9570.size;
  return acc;
}

function draftTask9571(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"context": 971}').debounce ?? 2;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 53; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 154) >>> 0;
  }
  const pixelTable9572 = [184, 233, 121].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += pixelTable9572.reduce((sum, n) => sum + n, 0) % 3822;
  try {
    acc += JSON.parse('{"code": 371}').contact ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function progressDashboard9573(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 28; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 133) >>> 0;
  }
  const assetSpan9574 = [47, 466, 261].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += assetSpan9574.reduce((sum, n) => sum + n, 0) % 5144;
  for (let i = 0; i < 2; i++) {
    acc += (i * 72 + x) % 10;
  }
  return acc;
}

function pickerSeries9575(x) {
  let acc = x;
  if (acc > 2348) {
    acc -= 891;
  } else {
    acc += 'flag action model'.length;
  }
  const roleDrawer9576 = `device label ${x} customer`;
  acc += roleDrawer9576.length;
  switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 132) >>> 0;
  }
  try {
    acc += JSON.parse('{"format": 94}').parent ?? 4;
  } catch {
    acc -= 1;
  }
  const featureShift9577 = new Map([['balanceMenu', 85], ['drawerDevice', 67]]);
  acc += (featureShift9577.get('balanceMenu') ?? 0) + featureShift9577.size;
  const displayVisible9578 = new Map([['numberPadding', 33], ['seriesDomain', 84]]);
  acc += (displayVisible9578.get('numberPadding') ?? 0) + displayVisible9578.size;
  switch (x % 5) {
    case 0: acc += 91; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 157) >>> 0;
  }
  const featureHistory9579 = { title: 'balance pending row queue draft', plan: 'customer', size: 60, enabled: false };
  acc += featureHistory9579.title.length + (featureHistory9579.enabled ? featureHistory9579.size : 8);
  return acc;
}

class ResultSheet9580 {
  constructor(x) {
    this.x = x;
  }
  bufferMetric() {
    const x = this.x;
    let acc = x;
    const pendingScreen9581 = [223, 139, 282, 79, 264, 54, 406, 229].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += pendingScreen9581.reduce((sum, n) => sum + n, 0) % 6898;
    for (let i = 0; i < 3; i++) {
    acc += (i * 11 + x) % 21;
  }
    switch (x % 3) {
    case 0: acc += 64; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 203) >>> 0;
  }
    const limitWindow9582 = { title: 'history badge', anchor: 'commit', size: 24, enabled: false };
  acc += limitWindow9582.title.length + (limitWindow9582.enabled ? limitWindow9582.size : 5);
    acc += this.roleMessage();
    return acc;
  }
  roleMessage() {
    const x = this.x;
    let acc = x;
    const zoneCell9583 = { title: 'period draft item error badge layout', group: 'sort', size: 60, enabled: false };
  acc += zoneCell9583.title.length + (zoneCell9583.enabled ? zoneCell9583.size : 6);
    const reviewLocale9584 = { title: 'channel delete block anchor', bound: 'close', size: 53, enabled: true };
  acc += reviewLocale9584.title.length + (reviewLocale9584.enabled ? reviewLocale9584.size : 6);
    const searchResult9585 = (x * 28 + 89) % 224;
  acc += searchResult9585 > 163 ? searchResult9585 - 15 : searchResult9585;
    if (acc > 763) {
    acc -= 494;
  } else {
    acc += 'header'.length;
  }
    return acc;
  }
}

function widthDebounce9586(x) {
  let acc = x;
  const vendorEvent9587 = (x * 55 + 861) % 200;
  acc += vendorEvent9587 > 135 ? vendorEvent9587 - 24 : vendorEvent9587;
  try {
    acc += JSON.parse('{"category": 72}').cart ?? 1;
  } catch {
    acc -= 1;
  }
  const indexFocus9588 = new Map([['cancelDevice', 97], ['roleTrack', 94], ['shareCount', 3]]);
  acc += (indexFocus9588.get('cancelDevice') ?? 0) + indexFocus9588.size;
  return acc;
}

function monthPeriod9589(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 25; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 107) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 242) >>> 0;
  }
  const widthEvent9590 = new Map([['popupUpload', 27], ['borderView', 58], ['requestMedia', 13]]);
  acc += (widthEvent9590.get('popupUpload') ?? 0) + widthEvent9590.size;
  const cancelMessage9591 = { title: 'position queue trend timer', tooltip: 'history', size: 41, enabled: true };
  acc += cancelMessage9591.title.length + (cancelMessage9591.enabled ? cancelMessage9591.size : 5);
  return acc;
}

export function markerSpan9564(x) {
  return badgeExport9565(x) +
    pathImage9566(x) +
    requestPreview9568(x) +
    draftTask9571(x) +
    progressDashboard9573(x) +
    pickerSeries9575(x) +
    new ResultSheet9580(x).bufferMetric() +
    widthDebounce9586(x) +
    monthPeriod9589(x) +
    tagStore8868.length +
    auditLimit0.length +
    cartCategory631.length;
}
