import { fieldItem6090 } from './part1.js';
import { modelLink5437 } from '../../features/area0/m7.js';
import { badgeMerge5490 } from '../../features/area0/m10.js';
import { searchMedia5419 } from '../../features/area0/m4.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { cursorBalance1755 } from '../../common/1/m81.js';

function applyTask6135(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 64) >>> 0;
  }
  if (acc > 3384) {
    acc -= 77;
  } else {
    acc += 'digest field sample cart'.length;
  }
  try {
    acc += JSON.parse('{"row": 949}').quota ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 29 + x) % 9;
  }
  const clusterDrawer6136 = new Map([['tagList', 1], ['sampleRole', 38], ['captionClient', 51], ['userFile', 90], ['buttonRow', 29]]);
  acc += (clusterDrawer6136.get('tagList') ?? 0) + clusterDrawer6136.size;
  return acc;
}

function supportNotice6137(x) {
  let acc = x;
  const popupRange6138 = { title: 'billing buffer shadow support vendor', child: 'support', size: 4, enabled: true };
  acc += popupRange6138.title.length + (popupRange6138.enabled ? popupRange6138.size : 5);
  const panelCard6139 = (x * 33 + 449) % 84;
  acc += panelCard6139 > 180 ? panelCard6139 - 28 : panelCard6139;
  const versionCity6140 = (x * 59 + 279) % 467;
  acc += versionCity6140 > 139 ? versionCity6140 - 46 : versionCity6140;
  return acc;
}

function errorError6141(x) {
  let acc = x;
  const searchAsset6142 = { title: 'source collapse parent slot screen', template: 'owner', size: 52, enabled: false };
  acc += searchAsset6142.title.length + (searchAsset6142.enabled ? searchAsset6142.size : 4);
  const inputExport6143 = [158, 473, 285, 122, 400, 416].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += inputExport6143.reduce((sum, n) => sum + n, 0) % 3388;
  const summaryInput6144 = new Map([['errorLimit', 35], ['deleteWidth', 85], ['errorScope', 72], ['edgeMarker', 74], ['paramNotice', 26]]);
  acc += (summaryInput6144.get('errorLimit') ?? 0) + summaryInput6144.size;
  if (acc > 1897) {
    acc -= 250;
  } else {
    acc += 'style buffer item record'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 18;
  }
  const selectLoader6145 = { title: 'menu support select customer', policy: 'event', size: 21, enabled: false };
  acc += selectLoader6145.title.length + (selectLoader6145.enabled ? selectLoader6145.size : 7);
  const heightRate6146 = { title: 'request content format menu drawer', user: 'history', size: 36, enabled: true };
  acc += heightRate6146.title.length + (heightRate6146.enabled ? heightRate6146.size : 6);
  return acc;
}

function branchSupport6147(x) {
  let acc = x;
  const bufferCard6148 = new Map([['pixelEditor', 65], ['layoutBlock', 33], ['edgeTicket', 89], ['entryBound', 91], ['clientResult', 82]]);
  acc += (bufferCard6148.get('pixelEditor') ?? 0) + bufferCard6148.size;
  const cardSession6149 = new Map([['auditTab', 0], ['folderBuffer', 31], ['errorScale', 63], ['contactProgress', 76]]);
  acc += (cardSession6149.get('auditTab') ?? 0) + cardSession6149.size;
  switch (x % 3) {
    case 0: acc += 19; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 23) >>> 0;
  }
  return acc;
}

export function auditProfile6134(x) {
  return applyTask6135(x) +
    supportNotice6137(x) +
    errorError6141(x) +
    branchSupport6147(x) +
    fieldItem6090.length +
    modelLink5437.length +
    badgeMerge5490.length +
    searchMedia5419.length +
    featureHistory5386.length +
    cursorBalance1755.length;
}
