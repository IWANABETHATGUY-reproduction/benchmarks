import { viewOrder7429 } from './m8.js';
import { flagStep7352 } from './m2.js';
import { contentHidden167 } from '../../core/m11.js';
import { itemSlot826 } from '../../common/0/m16.js';

function resultSchedule7778(x) {
  let acc = x;
  const vendorFolder7779 = `picker collapse order digest delete ${x} status column media`;
  acc += vendorFolder7779.length;
  switch (x % 3) {
    case 0: acc += 97; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 183) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 59; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 14 + x) % 19;
  }
  const statusIssue7780 = (x * 77 + 352) % 85;
  acc += statusIssue7780 > 160 ? statusIssue7780 - 28 : statusIssue7780;
  return acc;
}

function monthGroup7781(x) {
  let acc = x;
  if (acc > 468) {
    acc -= 649;
  } else {
    acc += 'month delete button'.length;
  }
  switch (x % 3) {
    case 0: acc += 71; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 14) >>> 0;
  }
  const confirmSeries7782 = new Map([['linkDisplay', 48], ['cacheModel', 47], ['sectionScreen', 90]]);
  acc += (confirmSeries7782.get('linkDisplay') ?? 0) + confirmSeries7782.size;
  if (acc > 4449) {
    acc -= 533;
  } else {
    acc += 'chart'.length;
  }
  return acc;
}

function toggleSeries7783(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 66 + x) % 20;
  }
  if (acc > 2633) {
    acc -= 575;
  } else {
    acc += 'select modal tab cart'.length;
  }
  const footerFeature7784 = [138, 435, 303, 356, 449].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += footerFeature7784.reduce((sum, n) => sum + n, 0) % 6948;
  const periodDevice7785 = (x * 54 + 37) % 36;
  acc += periodDevice7785 > 162 ? periodDevice7785 - 22 : periodDevice7785;
  const labelTimer7786 = [381, 228, 466, 4, 360, 273, 167, 60].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += labelTimer7786.reduce((sum, n) => sum + n, 0) % 963;
  return acc;
}

export function optionBorder7777(x) {
  return resultSchedule7778(x) +
    monthGroup7781(x) +
    toggleSeries7783(x) +
    viewOrder7429.length +
    flagStep7352.length +
    contentHidden167.length +
    itemSlot826.length;
}
