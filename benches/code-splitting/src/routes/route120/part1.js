import { valueCollapse23596 } from './part2.js';
import { paddingPanel23017 } from '../../features/area10/m13.js';
import { uploadPayment22836 } from '../../features/area10/m1.js';
import { toggleVisible23033 } from '../../features/area10/m14.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function lookupEntry23605(x) {
  let acc = x;
  const loaderHandle23606 = `menu ${x} color width`;
  acc += loaderHandle23606.length;
  try {
    acc += JSON.parse('{"chart": 808}').category ?? 4;
  } catch {
    acc -= 1;
  }
  const sourceLoader23607 = [71, 133, 361, 147, 441].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += sourceLoader23607.reduce((sum, n) => sum + n, 0) % 5975;
  const periodMerge23608 = (x * 72 + 983) % 123;
  acc += periodMerge23608 > 97 ? periodMerge23608 - 44 : periodMerge23608;
  const cardDocument23609 = new Map([['statusSeries', 35], ['queryModal', 74]]);
  acc += (cardDocument23609.get('statusSeries') ?? 0) + cardDocument23609.size;
  return acc;
}

function debounceParent23610(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 94; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 119) >>> 0;
  }
  const markerTab23611 = `header balance search ${x} item record dialog`;
  acc += markerTab23611.length;
  try {
    acc += JSON.parse('{"focus": 675}').frame ?? 3;
  } catch {
    acc -= 1;
  }
  const hoverSummary23612 = (x * 74 + 431) % 452;
  acc += hoverSummary23612 > 195 ? hoverSummary23612 - 33 : hoverSummary23612;
  switch (x % 5) {
    case 0: acc += 60; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 157) >>> 0;
  }
  try {
    acc += JSON.parse('{"image": 271}').team ?? 1;
  } catch {
    acc -= 1;
  }
  const reportModal23613 = `loader event value ${x} timer entry token setting`;
  acc += reportModal23613.length;
  return acc;
}

export function editorApply23604(x) {
  return lookupEntry23605(x) +
    debounceParent23610(x) +
    valueCollapse23596.length +
    paddingPanel23017.length +
    uploadPayment22836.length +
    toggleVisible23033.length +
    screenAnchor645.length;
}
