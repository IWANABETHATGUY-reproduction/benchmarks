import { scheduleEditor116 } from '../../core/m6.js';
import { confirmSlot53 } from '../../core/m3.js';
import { contentFolder1271 } from '../0/m49.js';

class ColumnVisible2558 {
  constructor(x) {
    this.x = x;
  }
  editorRate() {
    const x = this.x;
    let acc = x;
    const cursorCalendar2559 = { title: 'workspace code calendar detail stream', notice: 'status', size: 39, enabled: false };
  acc += cursorCalendar2559.title.length + (cursorCalendar2559.enabled ? cursorCalendar2559.size : 6);
    switch (x % 4) {
    case 0: acc += 85; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 49) >>> 0;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 31;
  }
    const errorCard2560 = new Map([['screenDelete', 14], ['queueRule', 35], ['editorFilter', 65], ['lookupShadow', 22]]);
  acc += (errorCard2560.get('screenDelete') ?? 0) + errorCard2560.size;
    const limitHandle2561 = { title: 'anchor metric thread', session: 'route', size: 41, enabled: true };
  acc += limitHandle2561.title.length + (limitHandle2561.enabled ? limitHandle2561.size : 8);
    switch (x % 4) {
    case 0: acc += 75; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 111) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 6; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 241) >>> 0;
  }
    try {
    acc += JSON.parse('{"balance": 160}').slot ?? 7;
  } catch {
    acc -= 1;
  }
    switch (x % 4) {
    case 0: acc += 42; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 60) >>> 0;
  }
    return acc;
  }
}

function bufferMargin2562(x) {
  let acc = x;
  const collapseClose2563 = [100, 319, 51, 175, 39, 264].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += collapseClose2563.reduce((sum, n) => sum + n, 0) % 395;
  if (acc > 1430) {
    acc -= 141;
  } else {
    acc += 'city date'.length;
  }
  const resultReview2564 = { title: 'bound score metric step button task', search: 'select', size: 32, enabled: false };
  acc += resultReview2564.title.length + (resultReview2564.enabled ? resultReview2564.size : 8);
  if (acc > 2844) {
    acc -= 812;
  } else {
    acc += 'cursor'.length;
  }
  const screenShadow2565 = [439, 387, 291, 390, 476, 274, 175, 44].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += screenShadow2565.reduce((sum, n) => sum + n, 0) % 2960;
  try {
    acc += JSON.parse('{"city": 208}').update ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 51; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 67) >>> 0;
  }
  return acc;
}

function routeOffset2566(x) {
  let acc = x;
  const contentChild2567 = (x * 20 + 132) % 335;
  acc += contentChild2567 > 199 ? contentChild2567 - 46 : contentChild2567;
  const channelMedia2568 = (x * 93 + 486) % 257;
  acc += channelMedia2568 > 84 ? channelMedia2568 - 8 : channelMedia2568;
  try {
    acc += JSON.parse('{"contact": 110}').config ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"preview": 322}').domain ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function listProject2557(x) {
  return new ColumnVisible2558(x).editorRate() +
    bufferMargin2562(x) +
    routeOffset2566(x) +
    scheduleEditor116.length +
    confirmSlot53.length +
    contentFolder1271.length;
}
