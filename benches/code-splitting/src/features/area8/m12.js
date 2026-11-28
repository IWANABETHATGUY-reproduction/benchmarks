import { fromEvent as rxFromEvent, BehaviorSubject as rxBehaviorSubject } from 'rxjs';
import { optionStatus19139 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function sizeVersion19320(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 39; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 50) >>> 0;
  }
  const assetScope19321 = [439, 320, 363, 2, 259, 155, 371, 478].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += assetScope19321.reduce((sum, n) => sum + n, 0) % 1283;
  if (acc > 3628) {
    acc -= 823;
  } else {
    acc += 'cart'.length;
  }
  switch (x % 4) {
    case 0: acc += 33; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 241) >>> 0;
  }
  const streamSheet19322 = (x * 50 + 454) % 456;
  acc += streamSheet19322 > 90 ? streamSheet19322 - 33 : streamSheet19322;
  const streamBalance19323 = [62, 401, 85, 220, 78, 204, 108, 76].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += streamBalance19323.reduce((sum, n) => sum + n, 0) % 2486;
  const hoverLimit19324 = [143, 345, 458, 323, 258, 138].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += hoverLimit19324.reduce((sum, n) => sum + n, 0) % 6615;
  const modeBalance19325 = `row feature rate comment ${x} channel range media`;
  acc += modeBalance19325.length;
  return acc;
}

function totalCard19326(x) {
  let acc = x;
  const rangePosition19327 = (x * 54 + 95) % 30;
  acc += rangePosition19327 > 186 ? rangePosition19327 - 26 : rangePosition19327;
  try {
    acc += JSON.parse('{"domain": 359}').plan ?? 9;
  } catch {
    acc -= 1;
  }
  const menuMode19328 = new Map([['loaderHeader', 48], ['rangeSlot', 2], ['zoneDetail', 88], ['rangeTab', 45], ['imageCache', 80]]);
  acc += (menuMode19328.get('loaderHeader') ?? 0) + menuMode19328.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 48 + x) % 10;
  }
  return acc;
}

function noticeFormat19329(x) {
  let acc = x;
  const contactOrder19330 = new Map([['threadBound', 46], ['policySelect', 5], ['childSearch', 41], ['userOrder', 66], ['branchUser', 41]]);
  acc += (contactOrder19330.get('threadBound') ?? 0) + contactOrder19330.size;
  const resultTarget19331 = { title: 'month period pixel', input: 'screen', size: 50, enabled: false };
  acc += resultTarget19331.title.length + (resultTarget19331.enabled ? resultTarget19331.size : 1);
  return acc;
}

export function historyPicker19319(x) {
  return sizeVersion19320(x) +
    totalCard19326(x) +
    noticeFormat19329(x) +
    rxFromEvent.length +
    rxBehaviorSubject.length +
    optionStatus19139.length +
    auditLimit0.length;
}
