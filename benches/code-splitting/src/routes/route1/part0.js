import { deleteRequest6202 } from './part1.js';
import { captionDebounce5899 } from '../../features/area0/m34.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { seriesRange5609 } from '../../features/area0/m16.js';

class PositionSummary6225 {
  constructor(x) {
    this.x = x;
  }
  detailRange() {
    const x = this.x;
    let acc = x;
    const expandPlan6226 = `item ${x} update card`;
  acc += expandPlan6226.length;
    acc += this.hoverFolder();
    acc += this.scheduleSize();
    return acc;
  }
  hoverFolder() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 90; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 115) >>> 0;
  }
    return acc;
  }
  scheduleSize() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 13; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 140) >>> 0;
  }
    return acc;
  }
}

function deleteActive6227(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 2; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 58) >>> 0;
  }
  try {
    acc += JSON.parse('{"row": 920}').page ?? 9;
  } catch {
    acc -= 1;
  }
  const paramOwner6228 = (x * 36 + 311) % 22;
  acc += paramOwner6228 > 134 ? paramOwner6228 - 2 : paramOwner6228;
  for (let i = 0; i < 2; i++) {
    acc += (i * 69 + x) % 28;
  }
  const fieldSlot6229 = `bound ${x} user`;
  acc += fieldSlot6229.length;
  if (acc > 4005) {
    acc -= 988;
  } else {
    acc += 'sheet check column'.length;
  }
  switch (x % 3) {
    case 0: acc += 29; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 246) >>> 0;
  }
  return acc;
}

function timerOption6230(x) {
  let acc = x;
  const cardRange6231 = [211, 171, 262, 472, 471, 468].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += cardRange6231.reduce((sum, n) => sum + n, 0) % 6566;
  const heightLocale6232 = { title: 'member ticket span track', request: 'branch', size: 3, enabled: true };
  acc += heightLocale6232.title.length + (heightLocale6232.enabled ? heightLocale6232.size : 6);
  for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 14;
  }
  const drawerCaption6233 = new Map([['ticketIndex', 51], ['cursorMerge', 0], ['viewUpload', 12], ['childDocument', 12], ['windowInput', 31]]);
  acc += (drawerCaption6233.get('ticketIndex') ?? 0) + drawerCaption6233.size;
  const codeCell6234 = (x * 59 + 376) % 28;
  acc += codeCell6234 > 174 ? codeCell6234 - 30 : codeCell6234;
  return acc;
}

function cardAddress6235(x) {
  let acc = x;
  const pointTeam6236 = [34, 231, 214, 451, 382, 128, 241].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += pointTeam6236.reduce((sum, n) => sum + n, 0) % 6249;
  try {
    acc += JSON.parse('{"thread": 488}').color ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"search": 456}').media ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function inputChannel6224(x) {
  return new PositionSummary6225(x).detailRange() +
    deleteActive6227(x) +
    timerOption6230(x) +
    cardAddress6235(x) +
    deleteRequest6202.length +
    captionDebounce5899.length +
    metricInput5399.length +
    seriesRange5609.length;
}
