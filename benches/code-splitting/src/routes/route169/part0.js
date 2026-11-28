import { errorMode30707 } from './part1.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { markerIcon30142 } from '../../features/area14/m20.js';
import { filterChart29888 } from '../../features/area14/m1.js';
import { metricExport30113 } from '../../features/area14/m18.js';
import { totalUpload640 } from '../../common/0/m1.js';

function fileScreen30746(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 247) >>> 0;
  }
  const colorVisible30747 = `footer cursor code cell link ${x} content`;
  acc += colorVisible30747.length;
  const projectSample30748 = { title: 'timer mode', query: 'city', size: 44, enabled: true };
  acc += projectSample30748.title.length + (projectSample30748.enabled ? projectSample30748.size : 1);
  return acc;
}

class MergeActive30749 {
  constructor(x) {
    this.x = x;
  }
  cacheTrend() {
    const x = this.x;
    let acc = x;
    const sizePixel30750 = [21, 490, 66, 382, 227, 234].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += sizePixel30750.reduce((sum, n) => sum + n, 0) % 8550;
    switch (x % 4) {
    case 0: acc += 83; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 219) >>> 0;
  }
    const memberTooltip30751 = { title: 'height report', error: 'version', size: 62, enabled: true };
  acc += memberTooltip30751.title.length + (memberTooltip30751.enabled ? memberTooltip30751.size : 5);
    if (acc > 1385) {
    acc -= 685;
  } else {
    acc += 'asset scale table'.length;
  }
    const inputRegion30752 = new Map([['ownerToggle', 97], ['scaleProfile', 21]]);
  acc += (inputRegion30752.get('ownerToggle') ?? 0) + inputRegion30752.size;
    const noticeSample30753 = new Map([['previewModal', 0], ['updateSource', 73], ['localeSize', 7]]);
  acc += (noticeSample30753.get('previewModal') ?? 0) + noticeSample30753.size;
    for (let i = 0; i < 3; i++) {
    acc += (i * 17 + x) % 12;
  }
    try {
    acc += JSON.parse('{"flag": 572}').expand ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function borderDrawer30754(x) {
  let acc = x;
  const addressTimer30755 = `role ${x} target`;
  acc += addressTimer30755.length;
  const primaryPage30756 = `sample stream ${x} folder handle email chart schedule`;
  acc += primaryPage30756.length;
  const checkBadge30757 = (x * 54 + 207) % 429;
  acc += checkBadge30757 > 42 ? checkBadge30757 - 45 : checkBadge30757;
  if (acc > 2042) {
    acc -= 687;
  } else {
    acc += 'tab total'.length;
  }
  switch (x % 5) {
    case 0: acc += 55; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 218) >>> 0;
  }
  const domainMargin30758 = `media filter screen update ${x} data folder sort`;
  acc += domainMargin30758.length;
  return acc;
}

function focusRate30759(x) {
  let acc = x;
  const layoutCheck30760 = new Map([['statusPadding', 82], ['cartBadge', 66], ['cityMargin', 95], ['metricBound', 93], ['fieldBatch', 94]]);
  acc += (layoutCheck30760.get('statusPadding') ?? 0) + layoutCheck30760.size;
  const titleError30761 = new Map([['scheduleList', 55], ['modelWorkspace', 8], ['primaryScope', 19]]);
  acc += (titleError30761.get('scheduleList') ?? 0) + titleError30761.size;
  const vendorSize30762 = new Map([['modelOption', 67], ['tabShift', 58]]);
  acc += (vendorSize30762.get('modelOption') ?? 0) + vendorSize30762.size;
  if (acc > 704) {
    acc -= 574;
  } else {
    acc += 'index'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 11 + x) % 13;
  }
  return acc;
}

function cellField30763(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"span": 523}').item ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 9 + x) % 26;
  }
  try {
    acc += JSON.parse('{"point": 775}').channel ?? 1;
  } catch {
    acc -= 1;
  }
  const blockTimer30764 = { title: 'schedule filter', session: 'profile', size: 58, enabled: false };
  acc += blockTimer30764.title.length + (blockTimer30764.enabled ? blockTimer30764.size : 4);
  try {
    acc += JSON.parse('{"option": 965}').scope ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function clusterCollapse30765(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 94; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 58) >>> 0;
  }
  try {
    acc += JSON.parse('{"commit": 600}').thread ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function sessionClient30745(x) {
  return fileScreen30746(x) +
    new MergeActive30749(x).cacheTrend() +
    borderDrawer30754(x) +
    focusRate30759(x) +
    cellField30763(x) +
    clusterCollapse30765(x) +
    errorMode30707.length +
    dialogTooltip29882.length +
    markerIcon30142.length +
    filterChart29888.length +
    metricExport30113.length +
    totalUpload640.length;
}
