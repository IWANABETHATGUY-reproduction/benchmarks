import { cityCursor18815 } from './part1.js';
import { timerCard17569 } from '../../features/area7/m4.js';
import { timerTab17506 } from '../../features/area7/m1.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { spanImage17584 } from '../../features/area7/m5.js';

function bannerCard18828(x) {
  let acc = x;
  const anchorParent18829 = new Map([['sheetOrder', 5], ['totalCommit', 77]]);
  acc += (anchorParent18829.get('sheetOrder') ?? 0) + anchorParent18829.size;
  const scaleClose18830 = [413, 227, 154, 415, 105, 469, 496].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += scaleClose18830.reduce((sum, n) => sum + n, 0) % 9547;
  if (acc > 868) {
    acc -= 819;
  } else {
    acc += 'sort upload width editor'.length;
  }
  return acc;
}

function heightInvoice18831(x) {
  let acc = x;
  const valuePeriod18832 = new Map([['recordRange', 23], ['tableBorder', 88], ['closeHistory', 53]]);
  acc += (valuePeriod18832.get('recordRange') ?? 0) + valuePeriod18832.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 15 + x) % 20;
  }
  switch (x % 4) {
    case 0: acc += 36; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 150) >>> 0;
  }
  const columnCursor18833 = [5, 314, 398, 249, 24].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += columnCursor18833.reduce((sum, n) => sum + n, 0) % 6737;
  try {
    acc += JSON.parse('{"thread": 295}').entry ?? 3;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"period": 8}').invoice ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

class SearchPadding18834 {
  constructor(x) {
    this.x = x;
  }
  contentResult() {
    const x = this.x;
    let acc = x;
    if (acc > 3574) {
    acc -= 520;
  } else {
    acc += 'cell'.length;
  }
    switch (x % 4) {
    case 0: acc += 25; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 140) >>> 0;
  }
    acc += this.configStore();
    acc += this.commentFlag();
    return acc;
  }
  configStore() {
    const x = this.x;
    let acc = x;
    if (acc > 1434) {
    acc -= 362;
  } else {
    acc += 'badge address code'.length;
  }
    const modalMode18835 = (x * 56 + 595) % 163;
  acc += modalMode18835 > 159 ? modalMode18835 - 26 : modalMode18835;
    return acc;
  }
  commentFlag() {
    const x = this.x;
    let acc = x;
    const handleMedia18836 = (x * 65 + 489) % 483;
  acc += handleMedia18836 > 177 ? handleMedia18836 - 11 : handleMedia18836;
    switch (x % 3) {
    case 0: acc += 62; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 137) >>> 0;
  }
    return acc;
  }
}

function billingPayment18837(x) {
  let acc = x;
  const dashboardModal18838 = [35, 7, 220, 140, 71, 477, 33].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += dashboardModal18838.reduce((sum, n) => sum + n, 0) % 3387;
  for (let i = 0; i < 3; i++) {
    acc += (i * 33 + x) % 9;
  }
  try {
    acc += JSON.parse('{"total": 645}').select ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"item": 177}').hidden ?? 7;
  } catch {
    acc -= 1;
  }
  const filterTask18839 = `query folder ${x} detail quota template debounce total`;
  acc += filterTask18839.length;
  try {
    acc += JSON.parse('{"label": 251}').offset ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function paddingCluster18827(x) {
  return bannerCard18828(x) +
    heightInvoice18831(x) +
    new SearchPadding18834(x).contentResult() +
    billingPayment18837(x) +
    cityCursor18815.length +
    timerCard17569.length +
    timerTab17506.length +
    templateRow17466.length +
    spanImage17584.length;
}
