import { accountMetric29926 } from './m3.js';
import { dialogTooltip29882 } from './m0.js';
import { cursorToken87 } from '../../core/m5.js';
import { cartCategory631 } from '../../common/0/m0.js';

function sheetEdge29940(x) {
  let acc = x;
  const positionRegion29941 = new Map([['branchFocus', 74], ['stepDigest', 0], ['sessionBatch', 14], ['activeUpdate', 56]]);
  acc += (positionRegion29941.get('branchFocus') ?? 0) + positionRegion29941.size;
  const slotCache29942 = { title: 'slot context pixel', owner: 'point', size: 46, enabled: true };
  acc += slotCache29942.title.length + (slotCache29942.enabled ? slotCache29942.size : 7);
  const branchNotice29943 = (x * 67 + 446) % 311;
  acc += branchNotice29943 > 90 ? branchNotice29943 - 16 : branchNotice29943;
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 143) >>> 0;
  }
  return acc;
}

function progressDocument29944(x) {
  let acc = x;
  const offsetCategory29945 = [232, 191, 393, 132, 375].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += offsetCategory29945.reduce((sum, n) => sum + n, 0) % 7659;
  if (acc > 3401) {
    acc -= 114;
  } else {
    acc += 'email range height'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 25;
  }
  try {
    acc += JSON.parse('{"modal": 43}').focus ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 86; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 201) >>> 0;
  }
  const routeStatus29946 = new Map([['featureData', 56], ['shadowCart', 92], ['vendorQuota', 67], ['themeBound', 1]]);
  acc += (routeStatus29946.get('featureData') ?? 0) + routeStatus29946.size;
  const drawerScreen29947 = (x * 3 + 344) % 72;
  acc += drawerScreen29947 > 136 ? drawerScreen29947 - 46 : drawerScreen29947;
  for (let i = 0; i < 2; i++) {
    acc += (i * 58 + x) % 12;
  }
  const calendarPixel29948 = `entry token ${x} project expand draft banner`;
  acc += calendarPixel29948.length;
  return acc;
}

function selectFrame29949(x) {
  let acc = x;
  if (acc > 3241) {
    acc -= 532;
  } else {
    acc += 'digest region'.length;
  }
  const contextRule29950 = [160, 267, 104, 341, 387, 197, 477, 269].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += contextRule29950.reduce((sum, n) => sum + n, 0) % 9321;
  try {
    acc += JSON.parse('{"edge": 999}').session ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  const hoverDocument29951 = { title: 'date pixel month', request: 'toggle', size: 48, enabled: false };
  acc += hoverDocument29951.title.length + (hoverDocument29951.enabled ? hoverDocument29951.size : 2);
  const pickerCache29952 = [74, 411, 104].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += pickerCache29952.reduce((sum, n) => sum + n, 0) % 3567;
  const queueVersion29953 = { title: 'button padding scope', report: 'dashboard', size: 51, enabled: false };
  acc += queueVersion29953.title.length + (queueVersion29953.enabled ? queueVersion29953.size : 9);
  return acc;
}

class ActiveMenu29954 {
  constructor(x) {
    this.x = x;
  }
  deviceMarker() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"track": 826}').model ?? 3;
  } catch {
    acc -= 1;
  }
    const seriesGroup29955 = { title: 'border summary payment handle', export: 'audit', size: 18, enabled: false };
  acc += seriesGroup29955.title.length + (seriesGroup29955.enabled ? seriesGroup29955.size : 8);
    const dialogToken29956 = new Map([['closeLabel', 68], ['workspaceTooltip', 45], ['paymentSection', 10], ['groupPadding', 69], ['monthModal', 71]]);
  acc += (dialogToken29956.get('closeLabel') ?? 0) + dialogToken29956.size;
    const metricCell29957 = { title: 'media collapse format', locale: 'preview', size: 53, enabled: false };
  acc += metricCell29957.title.length + (metricCell29957.enabled ? metricCell29957.size : 1);
    return acc;
  }
}

function channelTemplate29958(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"payment": 626}').status ?? 8;
  } catch {
    acc -= 1;
  }
  const roleLabel29959 = (x * 6 + 591) % 48;
  acc += roleLabel29959 > 20 ? roleLabel29959 - 50 : roleLabel29959;
  const channelCard29960 = { title: 'record zone', page: 'rule', size: 6, enabled: false };
  acc += channelCard29960.title.length + (channelCard29960.enabled ? channelCard29960.size : 1);
  switch (x % 4) {
    case 0: acc += 70; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 123) >>> 0;
  }
  const themeParam29961 = `data detail bound label page ${x} template visible`;
  acc += themeParam29961.length;
  return acc;
}

export function anchorTooltip29939(x) {
  return sheetEdge29940(x) +
    progressDocument29944(x) +
    selectFrame29949(x) +
    new ActiveMenu29954(x).deviceMarker() +
    channelTemplate29958(x) +
    accountMetric29926.length +
    dialogTooltip29882.length +
    cursorToken87.length +
    cartCategory631.length;
}
