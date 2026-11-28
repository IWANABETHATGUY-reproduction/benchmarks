import { accountCollapse9798 } from './part4.js';
import { shiftItem9044 } from '../../features/area2/m8.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { statusProfile9289 } from '../../features/area2/m15.js';
import { debounceDraft1679 } from '../../common/1/m77.js';
import { scheduleEditor116 } from '../../core/m6.js';

function exportFocus9827(x) {
  let acc = x;
  const queryQuota9828 = `report ${x} select shift media`;
  acc += queryQuota9828.length;
  const searchPlan9829 = [31, 366, 403, 249].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += searchPlan9829.reduce((sum, n) => sum + n, 0) % 9706;
  for (let i = 0; i < 3; i++) {
    acc += (i * 51 + x) % 24;
  }
  const clientSelect9830 = new Map([['draftBanner', 98], ['offsetDate', 83]]);
  acc += (clientSelect9830.get('draftBanner') ?? 0) + clientSelect9830.size;
  const resultOption9831 = (x * 59 + 168) % 348;
  acc += resultOption9831 > 185 ? resultOption9831 - 12 : resultOption9831;
  try {
    acc += JSON.parse('{"select": 515}').card ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function codeEmail9832(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 55 + x) % 24;
  }
  switch (x % 4) {
    case 0: acc += 93; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 55) >>> 0;
  }
  if (acc > 4053) {
    acc -= 851;
  } else {
    acc += 'frame'.length;
  }
  return acc;
}

export function memberSchedule9826(x) {
  return exportFocus9827(x) +
    codeEmail9832(x) +
    accountCollapse9798.length +
    shiftItem9044.length +
    tagStore8868.length +
    displayBound8902.length +
    statusProfile9289.length +
    debounceDraft1679.length +
    scheduleEditor116.length;
}
