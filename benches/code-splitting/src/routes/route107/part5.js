import { streamShare21116 } from './part6.js';
import { versionHidden19475 } from '../../features/area8/m20.js';
import { actionPadding19310 } from '../../features/area8/m11.js';
import { emailClient19155 } from '../../features/area8/m1.js';
import { detailCursor762 } from '../../common/0/m12.js';

function clusterScreen21137(x) {
  let acc = x;
  const memberEntry21138 = { title: 'scope table export', plan: 'media', size: 35, enabled: true };
  acc += memberEntry21138.title.length + (memberEntry21138.enabled ? memberEntry21138.size : 8);
  const commentEdge21139 = [394, 61, 24].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += commentEdge21139.reduce((sum, n) => sum + n, 0) % 7867;
  const planMerge21140 = { title: 'list border', review: 'width', size: 23, enabled: true };
  acc += planMerge21140.title.length + (planMerge21140.enabled ? planMerge21140.size : 9);
  const draftWorkspace21141 = { title: 'result sheet icon', cell: 'cluster', size: 42, enabled: false };
  acc += draftWorkspace21141.title.length + (draftWorkspace21141.enabled ? draftWorkspace21141.size : 2);
  const rateShadow21142 = [279, 257, 54, 409, 268, 338, 68, 447].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += rateShadow21142.reduce((sum, n) => sum + n, 0) % 8024;
  const planThread21143 = { title: 'upload delete', hidden: 'cluster', size: 56, enabled: true };
  acc += planThread21143.title.length + (planThread21143.enabled ? planThread21143.size : 3);
  if (acc > 2486) {
    acc -= 865;
  } else {
    acc += 'collapse price'.length;
  }
  switch (x % 4) {
    case 0: acc += 46; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 176) >>> 0;
  }
  return acc;
}

function popupCaption21144(x) {
  let acc = x;
  const modelProfile21145 = { title: 'shadow commit', shift: 'template', size: 12, enabled: false };
  acc += modelProfile21145.title.length + (modelProfile21145.enabled ? modelProfile21145.size : 7);
  const messageLayout21146 = `query address scale ${x} number`;
  acc += messageLayout21146.length;
  const popupPanel21147 = `cursor number version tab sample ${x} confirm update`;
  acc += popupPanel21147.length;
  const versionColor21148 = (x * 35 + 844) % 59;
  acc += versionColor21148 > 142 ? versionColor21148 - 8 : versionColor21148;
  const tagPoint21149 = (x * 89 + 836) % 200;
  acc += tagPoint21149 > 74 ? tagPoint21149 - 19 : tagPoint21149;
  switch (x % 3) {
    case 0: acc += 93; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  const customerTimer21150 = `param page data trend ${x} cancel page`;
  acc += customerTimer21150.length;
  const zoneDomain21151 = `content ${x} visible value score support primary`;
  acc += zoneDomain21151.length;
  return acc;
}

class CategoryDomain21152 {
  constructor(x) {
    this.x = x;
  }
  filterBanner() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"template": 255}').span ?? 9;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 16;
  }
    const historyClose21153 = { title: 'code header', slot: 'footer', size: 53, enabled: false };
  acc += historyClose21153.title.length + (historyClose21153.enabled ? historyClose21153.size : 5);
    acc += this.trendRow();
    return acc;
  }
  trendRow() {
    const x = this.x;
    let acc = x;
    const monthLookup21154 = [32, 461, 348, 325, 174, 17, 74, 243].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += monthLookup21154.reduce((sum, n) => sum + n, 0) % 7559;
    const sizeRequest21155 = [271, 265, 153, 28, 438, 227, 295, 139].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += sizeRequest21155.reduce((sum, n) => sum + n, 0) % 5641;
    const detailSearch21156 = { title: 'banner tag cancel', cache: 'cell', size: 44, enabled: false };
  acc += detailSearch21156.title.length + (detailSearch21156.enabled ? detailSearch21156.size : 3);
    return acc;
  }
}

function taskPoint21157(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"account": 71}').update ?? 6;
  } catch {
    acc -= 1;
  }
  const contentProject21158 = (x * 74 + 834) % 293;
  acc += contentProject21158 > 116 ? contentProject21158 - 25 : contentProject21158;
  const searchSetting21159 = (x * 85 + 645) % 337;
  acc += searchSetting21159 > 179 ? searchSetting21159 - 45 : searchSetting21159;
  const columnGroup21160 = [389, 241, 168, 231].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += columnGroup21160.reduce((sum, n) => sum + n, 0) % 6367;
  return acc;
}

export function rangeUser21136(x) {
  return clusterScreen21137(x) +
    popupCaption21144(x) +
    new CategoryDomain21152(x).filterBanner() +
    taskPoint21157(x) +
    streamShare21116.length +
    versionHidden19475.length +
    actionPadding19310.length +
    emailClient19155.length +
    detailCursor762.length;
}
