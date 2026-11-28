import { groupBy as loGroupBy, cloneDeep as loCloneDeep } from 'lodash-es';
import { auditLimit0 } from '../../core/m0.js';

class BlockModal1529 {
  constructor(x) {
    this.x = x;
  }
  cursorCursor() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 12; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 175) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 8; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 230) >>> 0;
  }
    switch (x % 3) {
    case 0: acc += 14; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 201) >>> 0;
  }
    acc += this.roleLayout();
    acc += this.tooltipPage();
    return acc;
  }
  roleLayout() {
    const x = this.x;
    let acc = x;
    const tokenData1530 = { title: 'page list share label setting', field: 'folder', size: 40, enabled: false };
  acc += tokenData1530.title.length + (tokenData1530.enabled ? tokenData1530.size : 2);
    const pointBatch1531 = `param media code image ${x} account handle`;
  acc += pointBatch1531.length;
    const scheduleMarker1532 = new Map([['filterQuery', 50], ['marginModal', 72], ['marginCard', 80]]);
  acc += (scheduleMarker1532.get('filterQuery') ?? 0) + scheduleMarker1532.size;
    return acc;
  }
  tooltipPage() {
    const x = this.x;
    let acc = x;
    const versionOwner1533 = `report ${x} display step token file`;
  acc += versionOwner1533.length;
    switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 115) >>> 0;
  }
    const imageMonth1534 = (x * 22 + 606) % 425;
  acc += imageMonth1534 > 71 ? imageMonth1534 - 49 : imageMonth1534;
    return acc;
  }
}

function imagePlan1535(x) {
  let acc = x;
  if (acc > 4187) {
    acc -= 812;
  } else {
    acc += 'search record session param'.length;
  }
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 251) >>> 0;
  }
  const previewTicket1536 = (x * 90 + 448) % 469;
  acc += previewTicket1536 > 118 ? previewTicket1536 - 10 : previewTicket1536;
  const featureCommit1537 = `menu source media stream token ${x} row digest locale`;
  acc += featureCommit1537.length;
  const ownerRegion1538 = new Map([['modalAmount', 48], ['contentTable', 1], ['rowAnchor', 45]]);
  acc += (ownerRegion1538.get('modalAmount') ?? 0) + ownerRegion1538.size;
  if (acc > 1920) {
    acc -= 973;
  } else {
    acc += 'position cursor'.length;
  }
  const shadowTotal1539 = `owner dashboard amount order ${x} workspace summary lookup param commit`;
  acc += shadowTotal1539.length;
  return acc;
}

function cityProgress1540(x) {
  let acc = x;
  const previewSession1541 = (x * 41 + 205) % 245;
  acc += previewSession1541 > 73 ? previewSession1541 - 31 : previewSession1541;
  const assetLimit1542 = new Map([['scheduleTemplate', 46], ['categorySort', 67], ['confirmTheme', 77], ['marginLimit', 96]]);
  acc += (assetLimit1542.get('scheduleTemplate') ?? 0) + assetLimit1542.size;
  const commitQuota1543 = [261, 418, 261, 188, 354, 373, 185, 435].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += commitQuota1543.reduce((sum, n) => sum + n, 0) % 5341;
  try {
    acc += JSON.parse('{"tab": 354}').domain ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 74; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 53) >>> 0;
  }
  return acc;
}

function popupCluster1544(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 79; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 163) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 66; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 134) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 99; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 145) >>> 0;
  }
  return acc;
}

class OrderVersion1545 {
  constructor(x) {
    this.x = x;
  }
  ticketHeader() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"date": 51}').shift ?? 5;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 29; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 135) >>> 0;
  }
    acc += this.batchCollapse();
    return acc;
  }
  batchCollapse() {
    const x = this.x;
    let acc = x;
    const captionPopup1546 = `cluster audit address delta email ${x} template marker scope style action`;
  acc += captionPopup1546.length;
    const heightRole1547 = { title: 'debounce customer popup message modal', expand: 'width', size: 39, enabled: true };
  acc += heightRole1547.title.length + (heightRole1547.enabled ? heightRole1547.size : 1);
    return acc;
  }
}

export function assetDraft1528(x) {
  return new BlockModal1529(x).cursorCursor() +
    imagePlan1535(x) +
    cityProgress1540(x) +
    popupCluster1544(x) +
    new OrderVersion1545(x).ticketHeader() +
    loGroupBy.length +
    loCloneDeep.length +
    auditLimit0.length;
}
