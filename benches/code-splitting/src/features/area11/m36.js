import { format as dfFormat, subMonths as dfSubMonths, differenceInCalendarDays as dfDifferenceInCalendarDays } from 'date-fns';
import { tagFlag130 } from '../../core/m8.js';

class LocaleDisplay25176 {
  constructor(x) {
    this.x = x;
  }
  themeVisible() {
    const x = this.x;
    let acc = x;
    const orderLocale25177 = { title: 'limit price', batch: 'date', size: 48, enabled: false };
  acc += orderLocale25177.title.length + (orderLocale25177.enabled ? orderLocale25177.size : 4);
    const numberFocus25178 = [148, 248, 479, 32, 213, 312, 165, 58].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += numberFocus25178.reduce((sum, n) => sum + n, 0) % 1977;
    try {
    acc += JSON.parse('{"span": 738}').shift ?? 8;
  } catch {
    acc -= 1;
  }
    const panelMonth25179 = (x * 11 + 479) % 37;
  acc += panelMonth25179 > 42 ? panelMonth25179 - 25 : panelMonth25179;
    return acc;
  }
}

function historyDate25180(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 72; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 128) >>> 0;
  }
  const balanceLoader25181 = { title: 'project margin footer channel entry', modal: 'size', size: 26, enabled: false };
  acc += balanceLoader25181.title.length + (balanceLoader25181.enabled ? balanceLoader25181.size : 1);
  const mergeHidden25182 = (x * 67 + 200) % 270;
  acc += mergeHidden25182 > 180 ? mergeHidden25182 - 33 : mergeHidden25182;
  try {
    acc += JSON.parse('{"locale": 775}').record ?? 9;
  } catch {
    acc -= 1;
  }
  const previewReport25183 = new Map([['resultAddress', 42], ['requestRoute', 26], ['versionColor', 31]]);
  acc += (previewReport25183.get('resultAddress') ?? 0) + previewReport25183.size;
  return acc;
}

function filterPending25184(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"menu": 834}').role ?? 8;
  } catch {
    acc -= 1;
  }
  const cachePreview25185 = (x * 75 + 946) % 361;
  acc += cachePreview25185 > 71 ? cachePreview25185 - 14 : cachePreview25185;
  if (acc > 1852) {
    acc -= 756;
  } else {
    acc += 'delete merge device'.length;
  }
  try {
    acc += JSON.parse('{"picker": 410}').comment ?? 4;
  } catch {
    acc -= 1;
  }
  const seriesSetting25186 = [39, 452, 262, 77, 226, 119, 130, 204].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += seriesSetting25186.reduce((sum, n) => sum + n, 0) % 8894;
  const tableHeader25187 = (x * 51 + 302) % 114;
  acc += tableHeader25187 > 80 ? tableHeader25187 - 31 : tableHeader25187;
  const sessionDelete25188 = `thread stream target ${x} cache order point`;
  acc += sessionDelete25188.length;
  const layoutEditor25189 = (x * 70 + 218) % 492;
  acc += layoutEditor25189 > 86 ? layoutEditor25189 - 29 : layoutEditor25189;
  return acc;
}

function activeError25190(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 71 + x) % 31;
  }
  try {
    acc += JSON.parse('{"content": 259}').border ?? 4;
  } catch {
    acc -= 1;
  }
  const menuItem25191 = [251, 330, 14, 329, 13, 440].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += menuItem25191.reduce((sum, n) => sum + n, 0) % 2739;
  return acc;
}

export function fieldDocument25175(x) {
  return new LocaleDisplay25176(x).themeVisible() +
    historyDate25180(x) +
    filterPending25184(x) +
    activeError25190(x) +
    dfFormat.length +
    dfSubMonths.length +
    dfDifferenceInCalendarDays.length +
    tagFlag130.length;
}
