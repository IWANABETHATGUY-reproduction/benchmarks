import { commentPadding25769 } from './part1.js';
import { localeEvent24683 } from '../../features/area11/m5.js';
import { itemAccount24890 } from '../../features/area11/m17.js';
import { noticeUpdate24639 } from '../../features/area11/m1.js';
import { drawerMargin665 } from '../../common/0/m5.js';

function cursorItem25782(x) {
  let acc = x;
  const colorSheet25783 = new Map([['collapseTask', 83], ['tabPicker', 91]]);
  acc += (colorSheet25783.get('collapseTask') ?? 0) + colorSheet25783.size;
  try {
    acc += JSON.parse('{"session": 377}').display ?? 2;
  } catch {
    acc -= 1;
  }
  const metricSpan25784 = [420, 128, 437].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += metricSpan25784.reduce((sum, n) => sum + n, 0) % 1891;
  for (let i = 0; i < 4; i++) {
    acc += (i * 24 + x) % 7;
  }
  return acc;
}

export function cacheMonth25781(x) {
  return cursorItem25782(x) +
    commentPadding25769.length +
    localeEvent24683.length +
    itemAccount24890.length +
    noticeUpdate24639.length +
    drawerMargin665.length;
}
