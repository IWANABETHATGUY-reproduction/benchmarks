import { recordChild7159 } from './part1.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { profileChart5404 } from '../../features/area0/m2.js';

function iconTemplate7165(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 35 + x) % 27;
  }
  const parentIndex7166 = `timer layout domain color step ${x} limit date device`;
  acc += parentIndex7166.length;
  switch (x % 3) {
    case 0: acc += 88; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 162) >>> 0;
  }
  const iconFolder7167 = new Map([['mergeLink', 54], ['boundModal', 53], ['sheetFooter', 52], ['filePrice', 43]]);
  acc += (iconFolder7167.get('mergeLink') ?? 0) + iconFolder7167.size;
  const applyStyle7168 = new Map([['channelQueue', 94], ['branchTag', 61]]);
  acc += (applyStyle7168.get('channelQueue') ?? 0) + applyStyle7168.size;
  return acc;
}

function visibleVendor7169(x) {
  let acc = x;
  const requestRate7170 = [216, 482, 434, 171].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += requestRate7170.reduce((sum, n) => sum + n, 0) % 1517;
  const borderStore7171 = `menu point ${x} scope category margin`;
  acc += borderStore7171.length;
  if (acc > 3798) {
    acc -= 682;
  } else {
    acc += 'event version'.length;
  }
  try {
    acc += JSON.parse('{"point": 496}').dialog ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"city": 609}').folder ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"source": 585}').rate ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 13;
  }
  return acc;
}

function trendHeader7172(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"scope": 257}').order ?? 9;
  } catch {
    acc -= 1;
  }
  const columnSpan7173 = (x * 55 + 688) % 67;
  acc += columnSpan7173 > 34 ? columnSpan7173 - 49 : columnSpan7173;
  return acc;
}

export function bannerTheme7164(x) {
  return iconTemplate7165(x) +
    visibleVendor7169(x) +
    trendHeader7172(x) +
    recordChild7159.length +
    featureHistory5386.length +
    profileChart5404.length;
}
