import { fieldSetting13843 } from './part1.js';
import { trendPosition12447 } from '../../features/area4/m5.js';
import { ticketPoint12404 } from '../../features/area4/m2.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { frameQueue2226 } from '../../common/2/m111.js';

class FormatQuota13867 {
  constructor(x) {
    this.x = x;
  }
  ownerMenu() {
    const x = this.x;
    let acc = x;
    const fieldList13868 = [144, 95, 430, 402].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += fieldList13868.reduce((sum, n) => sum + n, 0) % 6995;
    for (let i = 0; i < 4; i++) {
    acc += (i * 32 + x) % 17;
  }
    switch (x % 3) {
    case 0: acc += 26; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 67) >>> 0;
  }
    const userShift13869 = `check config ${x} edge display`;
  acc += userShift13869.length;
    return acc;
  }
}

function assetMargin13870(x) {
  let acc = x;
  if (acc > 627) {
    acc -= 925;
  } else {
    acc += 'quota session'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 24;
  }
  const lookupDisplay13871 = (x * 88 + 374) % 142;
  acc += lookupDisplay13871 > 80 ? lookupDisplay13871 - 2 : lookupDisplay13871;
  switch (x % 4) {
    case 0: acc += 25; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 202) >>> 0;
  }
  const exportTicket13872 = { title: 'width point view buffer issue number', ticket: 'vendor', size: 6, enabled: true };
  acc += exportTicket13872.title.length + (exportTicket13872.enabled ? exportTicket13872.size : 6);
  for (let i = 0; i < 2; i++) {
    acc += (i * 54 + x) % 14;
  }
  const ruleView13873 = new Map([['userHandle', 84], ['cityCancel', 65], ['dataDisplay', 15], ['configFile', 38]]);
  acc += (ruleView13873.get('userHandle') ?? 0) + ruleView13873.size;
  return acc;
}

function trendStep13874(x) {
  let acc = x;
  const folderPoint13875 = new Map([['entryFormat', 81], ['confirmActive', 39]]);
  acc += (folderPoint13875.get('entryFormat') ?? 0) + folderPoint13875.size;
  const tokenSelect13876 = (x * 11 + 778) % 424;
  acc += tokenSelect13876 > 197 ? tokenSelect13876 - 34 : tokenSelect13876;
  for (let i = 0; i < 4; i++) {
    acc += (i * 31 + x) % 13;
  }
  const sessionDate13877 = `block thread ${x} thread color editor metric`;
  acc += sessionDate13877.length;
  const exportLink13878 = new Map([['configSlot', 67], ['shareHeight', 2]]);
  acc += (exportLink13878.get('configSlot') ?? 0) + exportLink13878.size;
  const policyChild13879 = { title: 'policy flag error event dashboard offset', comment: 'point', size: 27, enabled: false };
  acc += policyChild13879.title.length + (policyChild13879.enabled ? policyChild13879.size : 2);
  const streamStyle13880 = [195, 340, 302, 427, 134, 393, 213].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += streamStyle13880.reduce((sum, n) => sum + n, 0) % 5118;
  return acc;
}

class TrackQueue13881 {
  constructor(x) {
    this.x = x;
  }
  periodPadding() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 31;
  }
    const pathCursor13882 = `model client ${x} payment region badge month menu`;
  acc += pathCursor13882.length;
    const hoverView13883 = new Map([['popupEvent', 46], ['targetShare', 76], ['paddingParent', 96], ['progressPrice', 25], ['projectDebounce', 81]]);
  acc += (hoverView13883.get('popupEvent') ?? 0) + hoverView13883.size;
    const deltaButton13884 = (x * 78 + 413) % 47;
  acc += deltaButton13884 > 90 ? deltaButton13884 - 37 : deltaButton13884;
    return acc;
  }
}

export function cellCode13866(x) {
  return new FormatQuota13867(x).ownerMenu() +
    assetMargin13870(x) +
    trendStep13874(x) +
    new TrackQueue13881(x).periodPadding() +
    fieldSetting13843.length +
    trendPosition12447.length +
    ticketPoint12404.length +
    buttonConfig12381.length +
    frameQueue2226.length;
}
