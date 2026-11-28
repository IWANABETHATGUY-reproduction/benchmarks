import { shareLookup26354 } from './part4.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { cacheQuota24700 } from '../../features/area11/m7.js';
import { localeEvent24683 } from '../../features/area11/m5.js';
import { quotaDevice724 } from '../../common/0/m9.js';

class HiddenLabel26363 {
  constructor(x) {
    this.x = x;
  }
  noticeEntry() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"track": 147}').price ?? 5;
  } catch {
    acc -= 1;
  }
    acc += this.focusGroup();
    acc += this.captionMode();
    return acc;
  }
  focusGroup() {
    const x = this.x;
    let acc = x;
    const channelSlot26364 = { title: 'filter sheet shift', collapse: 'route', size: 6, enabled: true };
  acc += channelSlot26364.title.length + (channelSlot26364.enabled ? channelSlot26364.size : 7);
    return acc;
  }
  captionMode() {
    const x = this.x;
    let acc = x;
    const debounceEvent26365 = `account ${x} sheet billing`;
  acc += debounceEvent26365.length;
    return acc;
  }
}

function imageFile26366(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 30; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 138) >>> 0;
  }
  try {
    acc += JSON.parse('{"field": 504}').sort ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 52 + x) % 13;
  }
  return acc;
}

function primaryToken26367(x) {
  let acc = x;
  const orderBatch26368 = [195, 1, 329, 127].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += orderBatch26368.reduce((sum, n) => sum + n, 0) % 5636;
  switch (x % 3) {
    case 0: acc += 2; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  const rowDraft26369 = (x * 4 + 997) % 435;
  acc += rowDraft26369 > 169 ? rowDraft26369 - 16 : rowDraft26369;
  const editorRule26370 = `commit issue report ${x} audit footer target metric city`;
  acc += editorRule26370.length;
  try {
    acc += JSON.parse('{"account": 177}').city ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"model": 185}').customer ?? 8;
  } catch {
    acc -= 1;
  }
  const menuTimer26371 = new Map([['checkPending', 8], ['edgeProfile', 86], ['cachePixel', 27], ['policyCursor', 64]]);
  acc += (menuTimer26371.get('checkPending') ?? 0) + menuTimer26371.size;
  return acc;
}

export function rowWindow26362(x) {
  return new HiddenLabel26363(x).noticeEntry() +
    imageFile26366(x) +
    primaryToken26367(x) +
    shareLookup26354.length +
    taskQuota24627.length +
    cacheQuota24700.length +
    localeEvent24683.length +
    quotaDevice724.length;
}
