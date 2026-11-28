import { debounce as loDebounce, cloneDeep as loCloneDeep, throttle as loThrottle } from 'lodash-es';
import { toggleStep14000 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

class FilterAsset14163 {
  constructor(x) {
    this.x = x;
  }
  threadClose() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 63 + x) % 22;
  }
    if (acc > 3974) {
    acc -= 963;
  } else {
    acc += 'template width'.length;
  }
    acc += this.uploadDisplay();
    acc += this.cityCommit();
    return acc;
  }
  uploadDisplay() {
    const x = this.x;
    let acc = x;
    const messageScope14164 = { title: 'file modal', bound: 'review', size: 2, enabled: true };
  acc += messageScope14164.title.length + (messageScope14164.enabled ? messageScope14164.size : 3);
    for (let i = 0; i < 2; i++) {
    acc += (i * 38 + x) % 15;
  }
    return acc;
  }
  cityCommit() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"cell": 798}').message ?? 2;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"limit": 262}').merge ?? 1;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

class CardField14165 {
  constructor(x) {
    this.x = x;
  }
  regionDetail() {
    const x = this.x;
    let acc = x;
    const panelTicket14166 = { title: 'tooltip field filter', popup: 'sheet', size: 14, enabled: false };
  acc += panelTicket14166.title.length + (panelTicket14166.enabled ? panelTicket14166.size : 9);
    const markerConfirm14167 = [113, 390, 118, 494, 481, 429, 207].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += markerConfirm14167.reduce((sum, n) => sum + n, 0) % 4876;
    if (acc > 3711) {
    acc -= 810;
  } else {
    acc += 'query media width config'.length;
  }
    const projectCheck14168 = { title: 'status table file upload store', primary: 'row', size: 1, enabled: false };
  acc += projectCheck14168.title.length + (projectCheck14168.enabled ? projectCheck14168.size : 1);
    const visibleSelect14169 = new Map([['contextResult', 71], ['mergeProgress', 31], ['stepQuery', 88]]);
  acc += (visibleSelect14169.get('contextResult') ?? 0) + visibleSelect14169.size;
    for (let i = 0; i < 2; i++) {
    acc += (i * 56 + x) % 30;
  }
    const styleSummary14170 = { title: 'tag track', marker: 'thread', size: 4, enabled: false };
  acc += styleSummary14170.title.length + (styleSummary14170.enabled ? styleSummary14170.size : 2);
    for (let i = 0; i < 2; i++) {
    acc += (i * 35 + x) % 27;
  }
    const scaleBadge14171 = `share title position update ${x} support edge editor group`;
  acc += scaleBadge14171.length;
    return acc;
  }
}

function groupFooter14172(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 41; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 28) >>> 0;
  }
  const pathOption14173 = `title item size source color ${x} banner`;
  acc += pathOption14173.length;
  const zoneSheet14174 = [40, 189, 358, 396, 54, 488, 167, 450].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += zoneSheet14174.reduce((sum, n) => sum + n, 0) % 9825;
  return acc;
}

export function applyOrder14162(x) {
  return new FilterAsset14163(x).threadClose() +
    new CardField14165(x).regionDetail() +
    groupFooter14172(x) +
    loDebounce.length +
    loCloneDeep.length +
    loThrottle.length +
    toggleStep14000.length +
    auditLimit0.length +
    cartCategory631.length;
}
