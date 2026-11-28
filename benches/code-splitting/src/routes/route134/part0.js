import { ruleToggle25509 } from './part1.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { panelContent24720 } from '../../features/area11/m9.js';
import { shareBranch25195 } from '../../features/area11/m38.js';
import { labelReport886 } from '../../common/0/m19.js';

function folderPanel25534(x) {
  let acc = x;
  const contentProfile25535 = `media bound ${x} total`;
  acc += contentProfile25535.length;
  const periodActive25536 = { title: 'ticket menu border button calendar', contact: 'series', size: 32, enabled: true };
  acc += periodActive25536.title.length + (periodActive25536.enabled ? periodActive25536.size : 4);
  try {
    acc += JSON.parse('{"card": 293}').search ?? 1;
  } catch {
    acc -= 1;
  }
  const periodBatch25537 = [65, 362, 478].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += periodBatch25537.reduce((sum, n) => sum + n, 0) % 9960;
  try {
    acc += JSON.parse('{"billing": 83}').width ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 2111) {
    acc -= 169;
  } else {
    acc += 'column range'.length;
  }
  const drawerMarker25538 = new Map([['pickerHeader', 55], ['groupDelta', 52]]);
  acc += (drawerMarker25538.get('pickerHeader') ?? 0) + drawerMarker25538.size;
  try {
    acc += JSON.parse('{"owner": 780}').action ?? 4;
  } catch {
    acc -= 1;
  }
  const storeResult25539 = new Map([['summaryBilling', 7], ['borderDomain', 73], ['versionPosition', 17]]);
  acc += (storeResult25539.get('summaryBilling') ?? 0) + storeResult25539.size;
  return acc;
}

function pickerCategory25540(x) {
  let acc = x;
  const footerConfirm25541 = `owner detail tag ${x} model column dashboard`;
  acc += footerConfirm25541.length;
  if (acc > 1712) {
    acc -= 527;
  } else {
    acc += 'vendor issue'.length;
  }
  const cardDashboard25542 = new Map([['searchDocument', 7], ['marginSeries', 37], ['dataConfirm', 71]]);
  acc += (cardDashboard25542.get('searchDocument') ?? 0) + cardDashboard25542.size;
  if (acc > 1230) {
    acc -= 265;
  } else {
    acc += 'edge tooltip'.length;
  }
  const modalTemplate25543 = `group record preview column value ${x} review index`;
  acc += modalTemplate25543.length;
  if (acc > 3287) {
    acc -= 354;
  } else {
    acc += 'account address bound'.length;
  }
  return acc;
}

function issueTimer25544(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 85; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 191) >>> 0;
  }
  const supportPoint25545 = (x * 61 + 482) % 45;
  acc += supportPoint25545 > 159 ? supportPoint25545 - 4 : supportPoint25545;
  try {
    acc += JSON.parse('{"period": 160}').banner ?? 6;
  } catch {
    acc -= 1;
  }
  const layoutLink25546 = [65, 190, 85].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += layoutLink25546.reduce((sum, n) => sum + n, 0) % 6390;
  if (acc > 2729) {
    acc -= 229;
  } else {
    acc += 'ticket feature focus'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 19 + x) % 26;
  }
  const visibleFooter25547 = (x * 75 + 775) % 251;
  acc += visibleFooter25547 > 72 ? visibleFooter25547 - 35 : visibleFooter25547;
  const applyFilter25548 = (x * 61 + 154) % 291;
  acc += applyFilter25548 > 192 ? applyFilter25548 - 4 : applyFilter25548;
  const itemBadge25549 = { title: 'result index branch shift domain', size: 'group', size: 37, enabled: true };
  acc += itemBadge25549.title.length + (itemBadge25549.enabled ? itemBadge25549.size : 2);
  return acc;
}

class BannerLoader25550 {
  constructor(x) {
    this.x = x;
  }
  footerRequest() {
    const x = this.x;
    let acc = x;
    const messageBlock25551 = [419, 348, 17].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += messageBlock25551.reduce((sum, n) => sum + n, 0) % 8870;
    const settingHeader25552 = `cluster ${x} icon modal`;
  acc += settingHeader25552.length;
    if (acc > 1533) {
    acc -= 884;
  } else {
    acc += 'billing'.length;
  }
    switch (x % 5) {
    case 0: acc += 29; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 237) >>> 0;
  }
    acc += this.widthFlag();
    return acc;
  }
  widthFlag() {
    const x = this.x;
    let acc = x;
    if (acc > 4259) {
    acc -= 431;
  } else {
    acc += 'billing table action date'.length;
  }
    const pathAsset25553 = new Map([['cartDevice', 51], ['countCalendar', 56], ['eventTarget', 46], ['indexHistory', 65]]);
  acc += (pathAsset25553.get('cartDevice') ?? 0) + pathAsset25553.size;
    try {
    acc += JSON.parse('{"frame": 611}').image ?? 3;
  } catch {
    acc -= 1;
  }
    const deletePosition25554 = `comment check thread ${x} index`;
  acc += deletePosition25554.length;
    return acc;
  }
}

export function themeView25533(x) {
  return folderPanel25534(x) +
    pickerCategory25540(x) +
    issueTimer25544(x) +
    new BannerLoader25550(x).footerRequest() +
    ruleToggle25509.length +
    taskQuota24627.length +
    panelContent24720.length +
    shareBranch25195.length +
    labelReport886.length;
}
