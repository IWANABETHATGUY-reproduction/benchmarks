import { subMonths as dfSubMonths, isAfter as dfIsAfter, format as dfFormat } from 'date-fns';
import { noticeScope24651 } from './m3.js';
import { cursorToken87 } from '../../core/m5.js';

function draftLayout25011(x) {
  let acc = x;
  const dashboardQuota25012 = `context ${x} slot`;
  acc += dashboardQuota25012.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 13;
  }
  const ruleTicket25013 = { title: 'cart session', summary: 'param', size: 12, enabled: true };
  acc += ruleTicket25013.title.length + (ruleTicket25013.enabled ? ruleTicket25013.size : 1);
  switch (x % 5) {
    case 0: acc += 46; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 177) >>> 0;
  }
  try {
    acc += JSON.parse('{"modal": 693}').size ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function rowChannel25014(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 5 + x) % 18;
  }
  const screenCity25015 = new Map([['pendingMessage', 40], ['themeSchedule', 56]]);
  acc += (screenCity25015.get('pendingMessage') ?? 0) + screenCity25015.size;
  const focusEmail25016 = [243, 307, 287, 288, 242, 21, 202].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += focusEmail25016.reduce((sum, n) => sum + n, 0) % 515;
  const messageMedia25017 = `title ${x} search index context member`;
  acc += messageMedia25017.length;
  const monthModal25018 = { title: 'style search', report: 'param', size: 30, enabled: false };
  acc += monthModal25018.title.length + (monthModal25018.enabled ? monthModal25018.size : 3);
  try {
    acc += JSON.parse('{"offset": 186}').marker ?? 5;
  } catch {
    acc -= 1;
  }
  const settingStatus25019 = { title: 'edge cancel event', vendor: 'content', size: 56, enabled: true };
  acc += settingStatus25019.title.length + (settingStatus25019.enabled ? settingStatus25019.size : 3);
  const shadowDomain25020 = { title: 'comment role active sheet account', margin: 'date', size: 51, enabled: false };
  acc += shadowDomain25020.title.length + (shadowDomain25020.enabled ? shadowDomain25020.size : 4);
  return acc;
}

function visibleQuota25021(x) {
  let acc = x;
  const rateCursor25022 = `cache param channel point anchor ${x} mode`;
  acc += rateCursor25022.length;
  const trackBatch25023 = `draft step ${x} entry option editor payment`;
  acc += trackBatch25023.length;
  const borderCommit25024 = new Map([['settingAsset', 14], ['supportDelta', 85]]);
  acc += (borderCommit25024.get('settingAsset') ?? 0) + borderCommit25024.size;
  return acc;
}

function filterUpdate25025(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 24; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 237) >>> 0;
  }
  const lookupDialog25026 = (x * 14 + 864) % 421;
  acc += lookupDialog25026 > 51 ? lookupDialog25026 - 11 : lookupDialog25026;
  for (let i = 0; i < 4; i++) {
    acc += (i * 73 + x) % 8;
  }
  const indexPath25027 = [115, 277, 277].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += indexPath25027.reduce((sum, n) => sum + n, 0) % 7858;
  const cartTotal25028 = { title: 'workspace export', address: 'workspace', size: 41, enabled: true };
  acc += cartTotal25028.title.length + (cartTotal25028.enabled ? cartTotal25028.size : 2);
  const contextCount25029 = (x * 86 + 984) % 65;
  acc += contextCount25029 > 59 ? contextCount25029 - 16 : contextCount25029;
  return acc;
}

function folderCell25030(x) {
  let acc = x;
  const popupStyle25031 = new Map([['debounceLabel', 86], ['cursorConfirm', 78], ['messageFeature', 42], ['threadRole', 20]]);
  acc += (popupStyle25031.get('debounceLabel') ?? 0) + popupStyle25031.size;
  const inputStyle25032 = { title: 'cluster loader slot', target: 'summary', size: 35, enabled: false };
  acc += inputStyle25032.title.length + (inputStyle25032.enabled ? inputStyle25032.size : 4);
  const sourcePayment25033 = { title: 'stream file', queue: 'thread', size: 46, enabled: false };
  acc += sourcePayment25033.title.length + (sourcePayment25033.enabled ? sourcePayment25033.size : 9);
  return acc;
}

export function deviceSearch25010(x) {
  return draftLayout25011(x) +
    rowChannel25014(x) +
    visibleQuota25021(x) +
    filterUpdate25025(x) +
    folderCell25030(x) +
    dfSubMonths.length +
    dfIsAfter.length +
    dfFormat.length +
    noticeScope24651.length +
    cursorToken87.length;
}
