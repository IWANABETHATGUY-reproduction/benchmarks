import { commitTask21867 } from './part1.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';

function dialogPolicy21870(x) {
  let acc = x;
  const listTooltip21871 = [399, 117, 49, 411, 299, 403, 58, 101].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += listTooltip21871.reduce((sum, n) => sum + n, 0) % 4759;
  const formatMetric21872 = { title: 'loader tag media hidden check search', drawer: 'popup', size: 15, enabled: false };
  acc += formatMetric21872.title.length + (formatMetric21872.enabled ? formatMetric21872.size : 7);
  try {
    acc += JSON.parse('{"entry": 67}').version ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function pointPixel21873(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"setting": 293}').route ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 49; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 245) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 15 + x) % 16;
  }
  const regionHistory21874 = { title: 'category size', button: 'project', size: 21, enabled: true };
  acc += regionHistory21874.title.length + (regionHistory21874.enabled ? regionHistory21874.size : 5);
  return acc;
}

class FooterColumn21875 {
  constructor(x) {
    this.x = x;
  }
  childSupport() {
    const x = this.x;
    let acc = x;
    const cursorDelta21876 = new Map([['tooltipEdge', 54], ['visibleStatus', 62]]);
  acc += (cursorDelta21876.get('tooltipEdge') ?? 0) + cursorDelta21876.size;
    acc += this.deviceDrawer();
    acc += this.exportList();
    return acc;
  }
  deviceDrawer() {
    const x = this.x;
    let acc = x;
    if (acc > 3315) {
    acc -= 147;
  } else {
    acc += 'shadow config pixel order'.length;
  }
    return acc;
  }
  exportList() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 29; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 200) >>> 0;
  }
    return acc;
  }
}

function filterSchedule21877(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 13 + x) % 8;
  }
  const deviceCart21878 = new Map([['tabActive', 81], ['regionIcon', 14], ['documentFile', 38], ['toggleOffset', 82]]);
  acc += (deviceCart21878.get('tabActive') ?? 0) + deviceCart21878.size;
  const paddingPanel21879 = { title: 'batch tooltip status', primary: 'document', size: 52, enabled: true };
  acc += paddingPanel21879.title.length + (paddingPanel21879.enabled ? paddingPanel21879.size : 3);
  return acc;
}

export function versionCell21869(x) {
  return dialogPolicy21870(x) +
    pointPixel21873(x) +
    new FooterColumn21875(x).childSupport() +
    filterSchedule21877(x) +
    commitTask21867.length +
    domainBadge21248.length +
    categoryHeight21263.length;
}
