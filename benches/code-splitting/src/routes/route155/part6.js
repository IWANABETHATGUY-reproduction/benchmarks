import { indexSize26431 } from '../../features/area12/m1.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { exportTrend737 } from '../../common/0/m11.js';
import { sizeCell8 } from '../../core/m1.js';

function eventButton28188(x) {
  let acc = x;
  const displayOwner28189 = new Map([['stepMenu', 52], ['billingHover', 16]]);
  acc += (displayOwner28189.get('stepMenu') ?? 0) + displayOwner28189.size;
  const pendingMode28190 = `input date button close ${x} slot queue data edge template`;
  acc += pendingMode28190.length;
  switch (x % 3) {
    case 0: acc += 15; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 1) >>> 0;
  }
  const toggleReport28191 = [287, 143, 125].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += toggleReport28191.reduce((sum, n) => sum + n, 0) % 3940;
  try {
    acc += JSON.parse('{"pixel": 984}').apply ?? 2;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 70; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 119) >>> 0;
  }
  return acc;
}

function updateDraft28192(x) {
  let acc = x;
  if (acc > 2334) {
    acc -= 347;
  } else {
    acc += 'number list menu'.length;
  }
  try {
    acc += JSON.parse('{"amount": 426}').picker ?? 7;
  } catch {
    acc -= 1;
  }
  const checkMetric28193 = [288, 250, 384].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += checkMetric28193.reduce((sum, n) => sum + n, 0) % 2085;
  const deletePolicy28194 = (x * 25 + 378) % 386;
  acc += deletePolicy28194 > 157 ? deletePolicy28194 - 19 : deletePolicy28194;
  if (acc > 2609) {
    acc -= 236;
  } else {
    acc += 'store'.length;
  }
  return acc;
}

export function anchorCustomer28187(x) {
  return eventButton28188(x) +
    updateDraft28192(x) +
    indexSize26431.length +
    headerQuery26418.length +
    exportTrend737.length +
    sizeCell8.length;
}
