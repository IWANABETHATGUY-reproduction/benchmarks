import { billingOffset25364 } from './part3.js';
import { resultPayment24656 } from '../../features/area11/m4.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { reviewQueue1810 } from '../../common/1/m85.js';

function primaryCheck25374(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 86; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 178) >>> 0;
  }
  const closeRate25375 = `region request theme merge ${x} event request handle`;
  acc += closeRate25375.length;
  const drawerCount25376 = `mode ${x} height detail summary count`;
  acc += drawerCount25376.length;
  const limitDomain25377 = [241, 319, 48, 265, 120, 326, 51, 118].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += limitDomain25377.reduce((sum, n) => sum + n, 0) % 9988;
  const resultConfirm25378 = { title: 'group thread invoice audit locale', delta: 'quota', size: 44, enabled: true };
  acc += resultConfirm25378.title.length + (resultConfirm25378.enabled ? resultConfirm25378.size : 6);
  const rowGroup25379 = new Map([['digestGroup', 4], ['badgeDialog', 54], ['codeLabel', 28]]);
  acc += (rowGroup25379.get('digestGroup') ?? 0) + rowGroup25379.size;
  switch (x % 5) {
    case 0: acc += 45; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 192) >>> 0;
  }
  const draftMessage25380 = `slot invoice document visible confirm ${x} billing anchor banner page`;
  acc += draftMessage25380.length;
  try {
    acc += JSON.parse('{"shadow": 608}').active ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function auditDashboard25381(x) {
  let acc = x;
  const marginThread25382 = `collapse ${x} width view address delta`;
  acc += marginThread25382.length;
  const focusMenu25383 = new Map([['vendorTheme', 69], ['childStatus', 26], ['closeBuffer', 88]]);
  acc += (focusMenu25383.get('vendorTheme') ?? 0) + focusMenu25383.size;
  const detailVisible25384 = { title: 'column result period', modal: 'history', size: 36, enabled: true };
  acc += detailVisible25384.title.length + (detailVisible25384.enabled ? detailVisible25384.size : 3);
  switch (x % 3) {
    case 0: acc += 89; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 28) >>> 0;
  }
  return acc;
}

export function linkPicker25373(x) {
  return primaryCheck25374(x) +
    auditDashboard25381(x) +
    billingOffset25364.length +
    resultPayment24656.length +
    taskQuota24627.length +
    reviewQueue1810.length;
}
