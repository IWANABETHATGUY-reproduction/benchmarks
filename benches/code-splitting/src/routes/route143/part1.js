import { pickerMode26372 } from './part2.js';
import { editorPending25073 } from '../../features/area11/m30.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { noticeUpdate24639 } from '../../features/area11/m1.js';
import { cartCategory631 } from '../../common/0/m0.js';

function folderMargin26384(x) {
  let acc = x;
  const trackPrice26385 = (x * 85 + 631) % 237;
  acc += trackPrice26385 > 21 ? trackPrice26385 - 42 : trackPrice26385;
  const digestSupport26386 = [424, 498, 97, 289, 55, 455, 219, 467].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += digestSupport26386.reduce((sum, n) => sum + n, 0) % 2403;
  try {
    acc += JSON.parse('{"span": 828}').sort ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 77; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 184) >>> 0;
  }
  const scopeDisplay26387 = { title: 'merge span expand policy close color', menu: 'score', size: 44, enabled: false };
  acc += scopeDisplay26387.title.length + (scopeDisplay26387.enabled ? scopeDisplay26387.size : 1);
  const buttonTrack26388 = (x * 85 + 206) % 154;
  acc += buttonTrack26388 > 199 ? buttonTrack26388 - 18 : buttonTrack26388;
  const summaryVersion26389 = { title: 'display action', address: 'editor', size: 8, enabled: true };
  acc += summaryVersion26389.title.length + (summaryVersion26389.enabled ? summaryVersion26389.size : 2);
  const titleHeader26390 = new Map([['queueScore', 89], ['cacheStatus', 83], ['statusRate', 61], ['positionAccount', 64]]);
  acc += (titleHeader26390.get('queueScore') ?? 0) + titleHeader26390.size;
  return acc;
}

function windowColumn26391(x) {
  let acc = x;
  const hiddenRow26392 = { title: 'task card metric domain record', search: 'page', size: 34, enabled: true };
  acc += hiddenRow26392.title.length + (hiddenRow26392.enabled ? hiddenRow26392.size : 6);
  switch (x % 3) {
    case 0: acc += 3; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 139) >>> 0;
  }
  const indexTheme26393 = [211, 319, 499, 482, 87].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += indexTheme26393.reduce((sum, n) => sum + n, 0) % 4770;
  try {
    acc += JSON.parse('{"hidden": 223}').range ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 83; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 148) >>> 0;
  }
  const primaryItem26394 = new Map([['commitStore', 7], ['eventField', 69], ['searchMarker', 97], ['pendingView', 96]]);
  acc += (primaryItem26394.get('commitStore') ?? 0) + primaryItem26394.size;
  return acc;
}

function editorEvent26395(x) {
  let acc = x;
  const applyMember26396 = new Map([['searchScope', 61], ['balanceParam', 73]]);
  acc += (applyMember26396.get('searchScope') ?? 0) + applyMember26396.size;
  try {
    acc += JSON.parse('{"link": 184}').stream ?? 4;
  } catch {
    acc -= 1;
  }
  const iconIndex26397 = new Map([['ownerContent', 95], ['eventBanner', 48], ['cardActive', 34], ['paymentProject', 52], ['uploadTable', 43]]);
  acc += (iconIndex26397.get('ownerContent') ?? 0) + iconIndex26397.size;
  return acc;
}

function framePayment26398(x) {
  let acc = x;
  const imageTrend26399 = new Map([['drawerParent', 10], ['mediaDashboard', 99]]);
  acc += (imageTrend26399.get('drawerParent') ?? 0) + imageTrend26399.size;
  const noticeAnchor26400 = { title: 'position customer', label: 'border', size: 16, enabled: true };
  acc += noticeAnchor26400.title.length + (noticeAnchor26400.enabled ? noticeAnchor26400.size : 9);
  const zoneHistory26401 = `sample track format select store ${x} layout frame editor bound`;
  acc += zoneHistory26401.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 24;
  }
  return acc;
}

export function shareDomain26383(x) {
  return folderMargin26384(x) +
    windowColumn26391(x) +
    editorEvent26395(x) +
    framePayment26398(x) +
    pickerMode26372.length +
    editorPending25073.length +
    taskQuota24627.length +
    noticeUpdate24639.length +
    cartCategory631.length;
}
