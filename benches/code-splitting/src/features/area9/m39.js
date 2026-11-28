import { categoryHeight21263 } from './m1.js';
import { expandFeature24 } from '../../core/m2.js';

function formatBound21840(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 26;
  }
  switch (x % 3) {
    case 0: acc += 28; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 186) >>> 0;
  }
  const headerShare21841 = new Map([['edgeConfirm', 63], ['detailQuery', 66], ['spanComment', 88], ['badgeMenu', 67], ['fieldPending', 54]]);
  acc += (headerShare21841.get('edgeConfirm') ?? 0) + headerShare21841.size;
  switch (x % 5) {
    case 0: acc += 93; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 21) >>> 0;
  }
  const uploadDashboard21842 = `close action cache ${x} check format header`;
  acc += uploadDashboard21842.length;
  switch (x % 3) {
    case 0: acc += 48; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 47) >>> 0;
  }
  const resultRange21843 = (x * 46 + 489) % 173;
  acc += resultRange21843 > 5 ? resultRange21843 - 14 : resultRange21843;
  return acc;
}

export function contactCalendar21839(x) {
  return formatBound21840(x) +
    categoryHeight21263.length +
    expandFeature24.length;
}
