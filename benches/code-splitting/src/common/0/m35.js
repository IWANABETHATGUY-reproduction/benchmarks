import { auditLimit0 } from '../../core/m0.js';
import { issueSheet520 } from '../../core/m33.js';
import { screenAnchor645 } from './m2.js';

function tooltipStore1092(x) {
  let acc = x;
  const historyFeature1093 = new Map([['pathPending', 54], ['tableModal', 23], ['threadSample', 27], ['mediaGroup', 85], ['sourceSpan', 91]]);
  acc += (historyFeature1093.get('pathPending') ?? 0) + historyFeature1093.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 27;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 57 + x) % 7;
  }
  switch (x % 4) {
    case 0: acc += 14; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  if (acc > 815) {
    acc -= 391;
  } else {
    acc += 'customer share'.length;
  }
  return acc;
}

class VendorIcon1094 {
  constructor(x) {
    this.x = x;
  }
  focusClient() {
    const x = this.x;
    let acc = x;
    if (acc > 3732) {
    acc -= 621;
  } else {
    acc += 'city footer position'.length;
  }
    const memberPadding1095 = new Map([['drawerContact', 54], ['modeHeight', 88], ['scoreBorder', 43], ['markerBound', 74]]);
  acc += (memberPadding1095.get('drawerContact') ?? 0) + memberPadding1095.size;
    acc += this.quotaChannel();
    acc += this.orderMessage();
    return acc;
  }
  quotaChannel() {
    const x = this.x;
    let acc = x;
    if (acc > 4787) {
    acc -= 760;
  } else {
    acc += 'active group issue audit'.length;
  }
    const targetComment1096 = new Map([['fieldIcon', 15], ['iconHandle', 59]]);
  acc += (targetComment1096.get('fieldIcon') ?? 0) + targetComment1096.size;
    return acc;
  }
  orderMessage() {
    const x = this.x;
    let acc = x;
    const hiddenStep1097 = new Map([['batchMenu', 52], ['valueThread', 20]]);
  acc += (hiddenStep1097.get('batchMenu') ?? 0) + hiddenStep1097.size;
    const dialogSource1098 = { title: 'account hover month', record: 'city', size: 7, enabled: false };
  acc += dialogSource1098.title.length + (dialogSource1098.enabled ? dialogSource1098.size : 9);
    return acc;
  }
}

function trendLookup1099(x) {
  let acc = x;
  if (acc > 4509) {
    acc -= 481;
  } else {
    acc += 'close cart'.length;
  }
  switch (x % 3) {
    case 0: acc += 1; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 65) >>> 0;
  }
  const issueConfirm1100 = { title: 'store detail link delta project', total: 'balance', size: 28, enabled: false };
  acc += issueConfirm1100.title.length + (issueConfirm1100.enabled ? issueConfirm1100.size : 9);
  const deltaContact1101 = new Map([['mediaRegion', 87], ['zoneLocale', 18], ['quotaLimit', 22], ['eventRule', 5]]);
  acc += (deltaContact1101.get('mediaRegion') ?? 0) + deltaContact1101.size;
  const configData1102 = [126, 359, 201, 190].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += configData1102.reduce((sum, n) => sum + n, 0) % 4070;
  const folderStatus1103 = `list ${x} metric email point`;
  acc += folderStatus1103.length;
  const chartTrack1104 = new Map([['viewScope', 47], ['clusterParam', 55], ['cursorEmail', 73], ['addressRegion', 89], ['fieldEmail', 33]]);
  acc += (chartTrack1104.get('viewScope') ?? 0) + chartTrack1104.size;
  const modelIcon1105 = (x * 13 + 690) % 207;
  acc += modelIcon1105 > 177 ? modelIcon1105 - 13 : modelIcon1105;
  return acc;
}

function tabProfile1106(x) {
  let acc = x;
  if (acc > 2389) {
    acc -= 938;
  } else {
    acc += 'trend'.length;
  }
  return acc;
}

export function deleteMenu1091(x) {
  return tooltipStore1092(x) +
    new VendorIcon1094(x).focusClient() +
    trendLookup1099(x) +
    tabProfile1106(x) +
    auditLimit0.length +
    issueSheet520.length +
    screenAnchor645.length;
}
