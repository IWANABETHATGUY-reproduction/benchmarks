import { focusTarget29987 } from '../../features/area14/m9.js';
import { anchorZone29912 } from '../../features/area14/m2.js';
import { sessionTag30452 } from '../../features/area14/m36.js';
import { expandFeature24 } from '../../core/m2.js';

function pathTemplate31421(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 39 + x) % 7;
  }
  try {
    acc += JSON.parse('{"input": 6}').panel ?? 3;
  } catch {
    acc -= 1;
  }
  const batchItem31422 = (x * 40 + 976) % 290;
  acc += batchItem31422 > 32 ? batchItem31422 - 37 : batchItem31422;
  switch (x % 4) {
    case 0: acc += 89; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 31) >>> 0;
  }
  const pixelList31423 = { title: 'cell vendor', profile: 'block', size: 51, enabled: false };
  acc += pixelList31423.title.length + (pixelList31423.enabled ? pixelList31423.size : 3);
  return acc;
}

function codeClient31424(x) {
  let acc = x;
  const customerQueue31425 = { title: 'city upload param range', header: 'sample', size: 39, enabled: true };
  acc += customerQueue31425.title.length + (customerQueue31425.enabled ? customerQueue31425.size : 2);
  const boundList31426 = new Map([['searchIndex', 77], ['queryHover', 18], ['projectHistory', 4], ['cacheDate', 84], ['colorAnchor', 21]]);
  acc += (boundList31426.get('searchIndex') ?? 0) + boundList31426.size;
  switch (x % 5) {
    case 0: acc += 88; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  if (acc > 3663) {
    acc -= 716;
  } else {
    acc += 'result support cell input'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 27;
  }
  switch (x % 5) {
    case 0: acc += 61; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 234) >>> 0;
  }
  try {
    acc += JSON.parse('{"template": 15}').title ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function priceLocale31427(x) {
  let acc = x;
  const cellIndex31428 = { title: 'upload folder month confirm timer', visible: 'template', size: 7, enabled: true };
  acc += cellIndex31428.title.length + (cellIndex31428.enabled ? cellIndex31428.size : 3);
  switch (x % 3) {
    case 0: acc += 39; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  try {
    acc += JSON.parse('{"request": 601}').param ?? 5;
  } catch {
    acc -= 1;
  }
  const updatePicker31429 = new Map([['customerScale', 19], ['eventEdge', 28]]);
  acc += (updatePicker31429.get('customerScale') ?? 0) + updatePicker31429.size;
  try {
    acc += JSON.parse('{"limit": 148}').quota ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 18 + x) % 26;
  }
  const filterTimer31430 = { title: 'cluster view user', loader: 'audit', size: 54, enabled: true };
  acc += filterTimer31430.title.length + (filterTimer31430.enabled ? filterTimer31430.size : 6);
  if (acc > 2103) {
    acc -= 931;
  } else {
    acc += 'picker detail progress'.length;
  }
  const targetBranch31431 = (x * 89 + 828) % 437;
  acc += targetBranch31431 > 69 ? targetBranch31431 - 13 : targetBranch31431;
  return acc;
}

class FocusStyle31432 {
  constructor(x) {
    this.x = x;
  }
  iconEntry() {
    const x = this.x;
    let acc = x;
    const sortTemplate31433 = new Map([['folderCollapse', 14], ['timerShadow', 9], ['auditParam', 17], ['sessionItem', 52]]);
  acc += (sortTemplate31433.get('folderCollapse') ?? 0) + sortTemplate31433.size;
    const branchMember31434 = `cursor ${x} member primary`;
  acc += branchMember31434.length;
    acc += this.countPlan();
    return acc;
  }
  countPlan() {
    const x = this.x;
    let acc = x;
    const displayPreview31435 = [276, 44, 5].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += displayPreview31435.reduce((sum, n) => sum + n, 0) % 1144;
    const metricTrend31436 = { title: 'content range', menu: 'scope', size: 24, enabled: false };
  acc += metricTrend31436.title.length + (metricTrend31436.enabled ? metricTrend31436.size : 6);
    return acc;
  }
}

class BlockFlag31437 {
  constructor(x) {
    this.x = x;
  }
  streamShare() {
    const x = this.x;
    let acc = x;
    const itemEditor31438 = (x * 4 + 334) % 175;
  acc += itemEditor31438 > 181 ? itemEditor31438 - 36 : itemEditor31438;
    try {
    acc += JSON.parse('{"limit": 929}').buffer ?? 6;
  } catch {
    acc -= 1;
  }
    const imageSpan31439 = (x * 49 + 738) % 401;
  acc += imageSpan31439 > 120 ? imageSpan31439 - 49 : imageSpan31439;
    for (let i = 0; i < 2; i++) {
    acc += (i * 57 + x) % 21;
  }
    acc += this.priceExport();
    return acc;
  }
  priceExport() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 97; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 157) >>> 0;
  }
    const bannerMerge31440 = [296, 40, 470, 425, 27, 181, 26, 8].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += bannerMerge31440.reduce((sum, n) => sum + n, 0) % 6748;
    switch (x % 3) {
    case 0: acc += 7; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 246) >>> 0;
  }
    const dataValue31441 = { title: 'score branch status data tag', report: 'popup', size: 44, enabled: false };
  acc += dataValue31441.title.length + (dataValue31441.enabled ? dataValue31441.size : 1);
    return acc;
  }
}

function ownerScale31442(x) {
  let acc = x;
  const marginSort31443 = (x * 74 + 240) % 65;
  acc += marginSort31443 > 73 ? marginSort31443 - 13 : marginSort31443;
  return acc;
}

export function deleteFocus31420(x) {
  return pathTemplate31421(x) +
    codeClient31424(x) +
    priceLocale31427(x) +
    new FocusStyle31432(x).iconEntry() +
    new BlockFlag31437(x).streamShare() +
    ownerScale31442(x) +
    focusTarget29987.length +
    anchorZone29912.length +
    sessionTag30452.length +
    expandFeature24.length;
}
