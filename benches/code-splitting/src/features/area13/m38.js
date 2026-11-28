import { map as rxMap, debounceTime as rxDebounceTime, fromEvent as rxFromEvent } from 'rxjs';
import { queryCaption28813 } from './m36.js';
import { boundDocument28260 } from './m0.js';
import { parentEdge430 } from '../../core/m27.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function closeShift28838(x) {
  let acc = x;
  if (acc > 480) {
    acc -= 130;
  } else {
    acc += 'template metric tooltip'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 9;
  }
  if (acc > 2916) {
    acc -= 951;
  } else {
    acc += 'pixel profile'.length;
  }
  try {
    acc += JSON.parse('{"trend": 561}').bound ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 514) {
    acc -= 500;
  } else {
    acc += 'scope'.length;
  }
  try {
    acc += JSON.parse('{"folder": 399}').hidden ?? 3;
  } catch {
    acc -= 1;
  }
  const blockPrimary28839 = [129, 369, 40].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += blockPrimary28839.reduce((sum, n) => sum + n, 0) % 6473;
  if (acc > 4565) {
    acc -= 546;
  } else {
    acc += 'issue'.length;
  }
  const toggleCursor28840 = [149, 189, 176].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += toggleCursor28840.reduce((sum, n) => sum + n, 0) % 5828;
  return acc;
}

function widthTask28841(x) {
  let acc = x;
  const pixelLookup28842 = { title: 'delta profile', payment: 'commit', size: 1, enabled: true };
  acc += pixelLookup28842.title.length + (pixelLookup28842.enabled ? pixelLookup28842.size : 1);
  const tableHeader28843 = [189, 337, 114].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += tableHeader28843.reduce((sum, n) => sum + n, 0) % 9014;
  if (acc > 1005) {
    acc -= 496;
  } else {
    acc += 'confirm path width collapse'.length;
  }
  const screenIssue28844 = `detail domain region ${x} schedule section range`;
  acc += screenIssue28844.length;
  const countTotal28845 = [445, 148, 264, 208, 192, 78, 76].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += countTotal28845.reduce((sum, n) => sum + n, 0) % 762;
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 10;
  }
  return acc;
}

function policyProfile28846(x) {
  let acc = x;
  const layoutIcon28847 = { title: 'config comment source zone point quota', buffer: 'cart', size: 31, enabled: false };
  acc += layoutIcon28847.title.length + (layoutIcon28847.enabled ? layoutIcon28847.size : 2);
  for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 28;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 73 + x) % 29;
  }
  const cartPanel28848 = { title: 'card number report', workspace: 'report', size: 36, enabled: true };
  acc += cartPanel28848.title.length + (cartPanel28848.enabled ? cartPanel28848.size : 9);
  const sessionIcon28849 = [390, 160, 160, 245, 149, 37, 434].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += sessionIcon28849.reduce((sum, n) => sum + n, 0) % 7752;
  const shiftGroup28850 = [295, 108, 195].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += shiftGroup28850.reduce((sum, n) => sum + n, 0) % 4173;
  const itemMetric28851 = [463, 422, 47, 366, 61].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += itemMetric28851.reduce((sum, n) => sum + n, 0) % 9153;
  if (acc > 1711) {
    acc -= 407;
  } else {
    acc += 'user digest height'.length;
  }
  return acc;
}

function cellTooltip28852(x) {
  let acc = x;
  if (acc > 2642) {
    acc -= 357;
  } else {
    acc += 'section'.length;
  }
  const contactPeriod28853 = new Map([['popupScale', 89], ['anchorScore', 4], ['orderRule', 55], ['contactContent', 15]]);
  acc += (contactPeriod28853.get('popupScale') ?? 0) + contactPeriod28853.size;
  return acc;
}

export function noticeDraft28837(x) {
  return closeShift28838(x) +
    widthTask28841(x) +
    policyProfile28846(x) +
    cellTooltip28852(x) +
    rxMap.length +
    rxDebounceTime.length +
    rxFromEvent.length +
    queryCaption28813.length +
    boundDocument28260.length +
    parentEdge430.length +
    screenAnchor645.length;
}
