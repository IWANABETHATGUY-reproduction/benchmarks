import { invoiceCity28156 } from './part1.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { dialogInput26665 } from '../../features/area12/m12.js';
import { indexSize26431 } from '../../features/area12/m1.js';
import { panelError26756 } from '../../features/area12/m20.js';
import { teamFrame689 } from '../../common/0/m8.js';

function contentToken28173(x) {
  let acc = x;
  const cartTab28174 = [84, 7, 130, 29, 192].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += cartTab28174.reduce((sum, n) => sum + n, 0) % 2249;
  const cancelMenu28175 = new Map([['mediaPrimary', 20], ['addressDigest', 36], ['domainStatus', 77], ['configCalendar', 60], ['listTarget', 5]]);
  acc += (cancelMenu28175.get('mediaPrimary') ?? 0) + cancelMenu28175.size;
  const recordHistory28176 = new Map([['pendingEmail', 19], ['cursorSort', 70], ['deletePayment', 85], ['threadPath', 41], ['routeProfile', 51]]);
  acc += (recordHistory28176.get('pendingEmail') ?? 0) + recordHistory28176.size;
  if (acc > 2675) {
    acc -= 567;
  } else {
    acc += 'region'.length;
  }
  try {
    acc += JSON.parse('{"progress": 476}').position ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 2; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 187) >>> 0;
  }
  const columnCancel28177 = (x * 72 + 542) % 16;
  acc += columnCancel28177 > 14 ? columnCancel28177 - 45 : columnCancel28177;
  return acc;
}

function paddingPoint28178(x) {
  let acc = x;
  if (acc > 606) {
    acc -= 427;
  } else {
    acc += 'sheet item'.length;
  }
  if (acc > 245) {
    acc -= 438;
  } else {
    acc += 'border'.length;
  }
  return acc;
}

export function debouncePopup28172(x) {
  return contentToken28173(x) +
    paddingPoint28178(x) +
    invoiceCity28156.length +
    headerQuery26418.length +
    dialogInput26665.length +
    indexSize26431.length +
    panelError26756.length +
    teamFrame689.length;
}
