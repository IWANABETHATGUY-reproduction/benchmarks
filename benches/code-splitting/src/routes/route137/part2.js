import { billingLocale25741 } from './part3.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { noticeUpdate24639 } from '../../features/area11/m1.js';
import { tokenWindow24824 } from '../../features/area11/m11.js';

function noticeCalendar25758(x) {
  let acc = x;
  const collapseSection25759 = { title: 'config option', group: 'share', size: 33, enabled: true };
  acc += collapseSection25759.title.length + (collapseSection25759.enabled ? collapseSection25759.size : 4);
  const supportGroup25760 = new Map([['shareImage', 21], ['trendRegion', 16], ['previewMonth', 6], ['cardDelta', 62], ['sectionSearch', 10]]);
  acc += (supportGroup25760.get('shareImage') ?? 0) + supportGroup25760.size;
  const emailUpload25761 = `layout commit customer feature ${x} upload notice`;
  acc += emailUpload25761.length;
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 174) >>> 0;
  }
  if (acc > 3029) {
    acc -= 753;
  } else {
    acc += 'scale code notice'.length;
  }
  switch (x % 5) {
    case 0: acc += 32; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 190) >>> 0;
  }
  return acc;
}

function modeParam25762(x) {
  let acc = x;
  const dateRow25763 = (x * 93 + 502) % 464;
  acc += dateRow25763 > 89 ? dateRow25763 - 49 : dateRow25763;
  const bannerCommit25764 = [439, 8, 363, 409].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += bannerCommit25764.reduce((sum, n) => sum + n, 0) % 2312;
  const settingSummary25765 = (x * 51 + 871) % 304;
  acc += settingSummary25765 > 14 ? settingSummary25765 - 10 : settingSummary25765;
  switch (x % 5) {
    case 0: acc += 52; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 7) >>> 0;
  }
  if (acc > 1654) {
    acc -= 214;
  } else {
    acc += 'offset collapse option icon'.length;
  }
  switch (x % 3) {
    case 0: acc += 99; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  const panelCart25766 = [477, 443, 20, 351, 134].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += panelCart25766.reduce((sum, n) => sum + n, 0) % 2329;
  return acc;
}

function focusFilter25767(x) {
  let acc = x;
  const ownerCustomer25768 = { title: 'comment customer preview vendor', delete: 'table', size: 42, enabled: true };
  acc += ownerCustomer25768.title.length + (ownerCustomer25768.enabled ? ownerCustomer25768.size : 7);
  switch (x % 5) {
    case 0: acc += 56; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 76) >>> 0;
  }
  if (acc > 4797) {
    acc -= 312;
  } else {
    acc += 'rate handle slot dashboard'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 7 + x) % 28;
  }
  return acc;
}

export function applyStep25757(x) {
  return noticeCalendar25758(x) +
    modeParam25762(x) +
    focusFilter25767(x) +
    billingLocale25741.length +
    taskQuota24627.length +
    noticeUpdate24639.length +
    tokenWindow24824.length;
}
