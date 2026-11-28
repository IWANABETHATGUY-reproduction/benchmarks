import { domainBadge21248 } from '../../features/area9/m0.js';
import { shiftStatus21310 } from '../../features/area9/m4.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';
import { paramStep21355 } from '../../features/area9/m8.js';

function shadowContext22465(x) {
  let acc = x;
  if (acc > 1125) {
    acc -= 697;
  } else {
    acc += 'cache buffer balance'.length;
  }
  switch (x % 3) {
    case 0: acc += 73; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 142) >>> 0;
  }
  const recordStore22466 = `merge comment rate amount preview ${x} category`;
  acc += recordStore22466.length;
  return acc;
}

class MergeAddress22467 {
  constructor(x) {
    this.x = x;
  }
  userNumber() {
    const x = this.x;
    let acc = x;
    const workspaceTheme22468 = [323, 84, 139, 346, 164, 485, 30, 159].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += workspaceTheme22468.reduce((sum, n) => sum + n, 0) % 3466;
    switch (x % 3) {
    case 0: acc += 89; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 6) >>> 0;
  }
    if (acc > 3121) {
    acc -= 441;
  } else {
    acc += 'option column target document'.length;
  }
    switch (x % 3) {
    case 0: acc += 48; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 101) >>> 0;
  }
    acc += this.widthRequest();
    return acc;
  }
  widthRequest() {
    const x = this.x;
    let acc = x;
    const tooltipAddress22469 = [271, 297, 347, 118].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += tooltipAddress22469.reduce((sum, n) => sum + n, 0) % 3924;
    const categorySetting22470 = { title: 'tag dashboard', customer: 'window', size: 35, enabled: true };
  acc += categorySetting22470.title.length + (categorySetting22470.enabled ? categorySetting22470.size : 9);
    if (acc > 784) {
    acc -= 215;
  } else {
    acc += 'context cart plan'.length;
  }
    const sectionParent22471 = { title: 'detail account comment filter setting', action: 'position', size: 63, enabled: false };
  acc += sectionParent22471.title.length + (sectionParent22471.enabled ? sectionParent22471.size : 3);
    return acc;
  }
}

function checkField22472(x) {
  let acc = x;
  const orderConfirm22473 = [433, 291, 441, 355, 387].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += orderConfirm22473.reduce((sum, n) => sum + n, 0) % 1412;
  if (acc > 4540) {
    acc -= 391;
  } else {
    acc += 'shift'.length;
  }
  const zoneDetail22474 = `feature header ${x} entry version delta`;
  acc += zoneDetail22474.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 25;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 10;
  }
  const recordAudit22475 = { title: 'count upload source client', order: 'chart', size: 35, enabled: true };
  acc += recordAudit22475.title.length + (recordAudit22475.enabled ? recordAudit22475.size : 1);
  return acc;
}

export function sortStyle22464(x) {
  return shadowContext22465(x) +
    new MergeAddress22467(x).userNumber() +
    checkField22472(x) +
    domainBadge21248.length +
    shiftStatus21310.length +
    categoryHeight21263.length +
    paramStep21355.length;
}
