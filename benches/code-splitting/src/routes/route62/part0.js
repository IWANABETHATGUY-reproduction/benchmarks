import { routeOffset14816 } from './part1.js';
import { vendorWorkspace14184 } from '../../features/area5/m13.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { rateCluster14014 } from '../../features/area5/m2.js';
import { paramReview922 } from '../../common/0/m21.js';
import { layoutMargin119 } from '../../core/m7.js';

function colorUser14826(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 5; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 118) >>> 0;
  }
  try {
    acc += JSON.parse('{"data": 756}').zone ?? 8;
  } catch {
    acc -= 1;
  }
  const inputMerge14827 = { title: 'style batch vendor category asset', month: 'dialog', size: 12, enabled: false };
  acc += inputMerge14827.title.length + (inputMerge14827.enabled ? inputMerge14827.size : 6);
  if (acc > 2512) {
    acc -= 899;
  } else {
    acc += 'table amount focus'.length;
  }
  const trendMember14828 = new Map([['policyPreview', 53], ['trackRecord', 75], ['streamEdge', 64], ['slotHeight', 33], ['selectSession', 63]]);
  acc += (trendMember14828.get('policyPreview') ?? 0) + trendMember14828.size;
  return acc;
}

class SpanDetail14829 {
  constructor(x) {
    this.x = x;
  }
  pathDialog() {
    const x = this.x;
    let acc = x;
    const groupDocument14830 = `member owner card ${x} screen commit position`;
  acc += groupDocument14830.length;
    for (let i = 0; i < 3; i++) {
    acc += (i * 73 + x) % 28;
  }
    if (acc > 911) {
    acc -= 678;
  } else {
    acc += 'panel border cache'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 27 + x) % 26;
  }
    acc += this.deviceBatch();
    return acc;
  }
  deviceBatch() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 62 + x) % 16;
  }
    const branchModel14831 = new Map([['tooltipRow', 37], ['valueClient', 7], ['framePeriod', 69], ['profileLink', 34]]);
  acc += (branchModel14831.get('tooltipRow') ?? 0) + branchModel14831.size;
    switch (x % 5) {
    case 0: acc += 8; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 161) >>> 0;
  }
    const pixelProject14832 = new Map([['numberBatch', 72], ['totalEntry', 89], ['closePrice', 11]]);
  acc += (pixelProject14832.get('numberBatch') ?? 0) + pixelProject14832.size;
    return acc;
  }
}

function deltaContent14833(x) {
  let acc = x;
  const commitDashboard14834 = new Map([['rateDelta', 89], ['auditCategory', 95], ['tabTitle', 8]]);
  acc += (commitDashboard14834.get('rateDelta') ?? 0) + commitDashboard14834.size;
  const positionCategory14835 = `picker marker cluster asset ${x} check`;
  acc += positionCategory14835.length;
  if (acc > 164) {
    acc -= 446;
  } else {
    acc += 'month series flag record'.length;
  }
  const markerComment14836 = `quota total ${x} ticket border feature`;
  acc += markerComment14836.length;
  if (acc > 1172) {
    acc -= 891;
  } else {
    acc += 'cache code footer'.length;
  }
  switch (x % 3) {
    case 0: acc += 29; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 104) >>> 0;
  }
  return acc;
}

function noticeMarker14837(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 73; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 43) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 10 + x) % 31;
  }
  const titleRoute14838 = [349, 197, 224, 434, 369, 61, 377].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += titleRoute14838.reduce((sum, n) => sum + n, 0) % 2767;
  return acc;
}

function requestPrimary14839(x) {
  let acc = x;
  const errorLimit14840 = new Map([['scoreComment', 66], ['accountProgress', 45], ['fieldSchedule', 72]]);
  acc += (errorLimit14840.get('scoreComment') ?? 0) + errorLimit14840.size;
  try {
    acc += JSON.parse('{"template": 178}').limit ?? 2;
  } catch {
    acc -= 1;
  }
  const userOrder14841 = [359, 108, 295, 13, 29, 27, 494, 190].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += userOrder14841.reduce((sum, n) => sum + n, 0) % 4282;
  for (let i = 0; i < 3; i++) {
    acc += (i * 44 + x) % 21;
  }
  return acc;
}

class DebounceQueue14842 {
  constructor(x) {
    this.x = x;
  }
  versionClient() {
    const x = this.x;
    let acc = x;
    const domainValue14843 = `schedule region shadow balance ${x} lookup member`;
  acc += domainValue14843.length;
    acc += this.emailDisplay();
    acc += this.storeAction();
    return acc;
  }
  emailDisplay() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"debounce": 32}').shadow ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  storeAction() {
    const x = this.x;
    let acc = x;
    const borderCard14844 = `total ${x} support batch billing theme user`;
  acc += borderCard14844.length;
    return acc;
  }
}

export function teamDisplay14825(x) {
  return colorUser14826(x) +
    new SpanDetail14829(x).pathDialog() +
    deltaContent14833(x) +
    noticeMarker14837(x) +
    requestPrimary14839(x) +
    new DebounceQueue14842(x).versionClient() +
    routeOffset14816.length +
    vendorWorkspace14184.length +
    sizeTeam14006.length +
    toggleStep14000.length +
    rateCluster14014.length +
    paramReview922.length +
    layoutMargin119.length;
}
