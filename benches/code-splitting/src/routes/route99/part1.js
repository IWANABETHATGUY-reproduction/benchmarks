import { configCalendar20192 } from './part2.js';
import { valueAmount19332 } from '../../features/area8/m13.js';
import { blockIssue19187 } from '../../features/area8/m3.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { displayThread19180 } from '../../features/area8/m2.js';

class ColorNotice20222 {
  constructor(x) {
    this.x = x;
  }
  orderTarget() {
    const x = this.x;
    let acc = x;
    const checkPage20223 = { title: 'hover locale role tab field feature', editor: 'invoice', size: 32, enabled: false };
  acc += checkPage20223.title.length + (checkPage20223.enabled ? checkPage20223.size : 7);
    acc += this.parentMenu();
    acc += this.labelColor();
    return acc;
  }
  parentMenu() {
    const x = this.x;
    let acc = x;
    if (acc > 2615) {
    acc -= 106;
  } else {
    acc += 'view column window'.length;
  }
    return acc;
  }
  labelColor() {
    const x = this.x;
    let acc = x;
    const entryPopup20224 = [438, 466, 170, 75, 34, 225, 362].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += entryPopup20224.reduce((sum, n) => sum + n, 0) % 429;
    return acc;
  }
}

function ruleGroup20225(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 8;
  }
  const folderEdge20226 = { title: 'profile cursor price', index: 'upload', size: 52, enabled: true };
  acc += folderEdge20226.title.length + (folderEdge20226.enabled ? folderEdge20226.size : 3);
  const cacheTrack20227 = [231, 235, 481, 121, 0, 20, 282, 93].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += cacheTrack20227.reduce((sum, n) => sum + n, 0) % 2564;
  const branchMenu20228 = new Map([['digestBanner', 10], ['actionPadding', 44]]);
  acc += (branchMenu20228.get('digestBanner') ?? 0) + branchMenu20228.size;
  if (acc > 3930) {
    acc -= 362;
  } else {
    acc += 'history hover timer header'.length;
  }
  try {
    acc += JSON.parse('{"shadow": 84}').entry ?? 1;
  } catch {
    acc -= 1;
  }
  const ticketReport20229 = [188, 68, 122, 298].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += ticketReport20229.reduce((sum, n) => sum + n, 0) % 6317;
  switch (x % 4) {
    case 0: acc += 68; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 169) >>> 0;
  }
  return acc;
}

function regionRoute20230(x) {
  let acc = x;
  const memberAmount20231 = `list filter timer shift tab ${x} chart client`;
  acc += memberAmount20231.length;
  const colorTheme20232 = `account domain error ${x} support task`;
  acc += colorTheme20232.length;
  switch (x % 3) {
    case 0: acc += 34; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 73) >>> 0;
  }
  const tooltipPlan20233 = new Map([['columnCursor', 4], ['targetTrend', 71], ['statusFrame', 1], ['projectSpan', 92]]);
  acc += (tooltipPlan20233.get('columnCursor') ?? 0) + tooltipPlan20233.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 29;
  }
  const drawerLabel20234 = { title: 'result drawer point source expand', progress: 'account', size: 42, enabled: false };
  acc += drawerLabel20234.title.length + (drawerLabel20234.enabled ? drawerLabel20234.size : 9);
  return acc;
}

function paddingTrack20235(x) {
  let acc = x;
  const boundChild20236 = [210, 72, 316, 102, 224, 11, 158, 227].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += boundChild20236.reduce((sum, n) => sum + n, 0) % 5942;
  const widthSheet20237 = { title: 'marker user', sheet: 'error', size: 56, enabled: true };
  acc += widthSheet20237.title.length + (widthSheet20237.enabled ? widthSheet20237.size : 5);
  switch (x % 5) {
    case 0: acc += 41; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 105) >>> 0;
  }
  const paymentClose20238 = [457, 355, 36, 182, 138].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += paymentClose20238.reduce((sum, n) => sum + n, 0) % 416;
  return acc;
}

export function badgePolicy20221(x) {
  return new ColorNotice20222(x).orderTarget() +
    ruleGroup20225(x) +
    regionRoute20230(x) +
    paddingTrack20235(x) +
    configCalendar20192.length +
    valueAmount19332.length +
    blockIssue19187.length +
    optionStatus19139.length +
    displayThread19180.length;
}
