import { applyRoute29762 } from './part6.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { queryCaption28813 } from '../../features/area13/m36.js';
import { fieldAmount28340 } from '../../features/area13/m4.js';
import { settingPrimary728 } from '../../common/0/m10.js';

function sourceSelect29793(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 84) >>> 0;
  }
  const rateSort29794 = new Map([['previewStep', 94], ['deltaClient', 84], ['batchCaption', 40], ['pointMessage', 29]]);
  acc += (rateSort29794.get('previewStep') ?? 0) + rateSort29794.size;
  const timerMerge29795 = [332, 403, 327, 244, 377].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += timerMerge29795.reduce((sum, n) => sum + n, 0) % 5500;
  const localeMetric29796 = new Map([['modalView', 25], ['orderClient', 31], ['chartValue', 93], ['shiftDialog', 74]]);
  acc += (localeMetric29796.get('modalView') ?? 0) + localeMetric29796.size;
  if (acc > 2325) {
    acc -= 636;
  } else {
    acc += 'span banner'.length;
  }
  const digestHistory29797 = `rule series close hover ${x} editor history table locale list`;
  acc += digestHistory29797.length;
  switch (x % 4) {
    case 0: acc += 58; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 147) >>> 0;
  }
  const vendorLookup29798 = { title: 'slot request window tab list domain', hidden: 'entry', size: 48, enabled: false };
  acc += vendorLookup29798.title.length + (vendorLookup29798.enabled ? vendorLookup29798.size : 1);
  return acc;
}

class SummaryExpand29799 {
  constructor(x) {
    this.x = x;
  }
  contextFlag() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 54; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 122) >>> 0;
  }
    if (acc > 3988) {
    acc -= 567;
  } else {
    acc += 'store history region'.length;
  }
    const countLayout29800 = new Map([['imageMetric', 86], ['hiddenCursor', 84]]);
  acc += (countLayout29800.get('imageMetric') ?? 0) + countLayout29800.size;
    for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 8;
  }
    const documentBuffer29801 = [193, 474, 238, 254, 57].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += documentBuffer29801.reduce((sum, n) => sum + n, 0) % 5078;
    switch (x % 5) {
    case 0: acc += 55; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 27) >>> 0;
  }
    return acc;
  }
}

function widthExpand29802(x) {
  let acc = x;
  const ticketScope29803 = `border editor batch project progress ${x} cell result`;
  acc += ticketScope29803.length;
  if (acc > 420) {
    acc -= 949;
  } else {
    acc += 'quota'.length;
  }
  const invoiceInvoice29804 = `cursor data visible banner ${x} cluster screen entry`;
  acc += invoiceInvoice29804.length;
  const pageScreen29805 = new Map([['colorToken', 58], ['tableHover', 85]]);
  acc += (pageScreen29805.get('colorToken') ?? 0) + pageScreen29805.size;
  const scopeConfig29806 = [419, 402, 204, 379].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += scopeConfig29806.reduce((sum, n) => sum + n, 0) % 8626;
  for (let i = 0; i < 3; i++) {
    acc += (i * 32 + x) % 22;
  }
  return acc;
}

export function targetDelta29792(x) {
  return sourceSelect29793(x) +
    new SummaryExpand29799(x).contextFlag() +
    widthExpand29802(x) +
    applyRoute29762.length +
    badgeContact28307.length +
    boundDocument28260.length +
    queryCaption28813.length +
    fieldAmount28340.length +
    settingPrimary728.length;
}
