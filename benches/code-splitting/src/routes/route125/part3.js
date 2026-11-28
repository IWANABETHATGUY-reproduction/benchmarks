import { ownerPayment24055 } from './part4.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { checkTooltip23208 } from '../../features/area10/m24.js';
import { uploadPayment22836 } from '../../features/area10/m1.js';
import { viewSeries22849 } from '../../features/area10/m2.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { auditLimit0 } from '../../core/m0.js';

function storeWidth24072(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"delete": 437}').invoice ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 1354) {
    acc -= 210;
  } else {
    acc += 'collapse message export channel'.length;
  }
  const numberSupport24073 = (x * 95 + 527) % 475;
  acc += numberSupport24073 > 200 ? numberSupport24073 - 21 : numberSupport24073;
  try {
    acc += JSON.parse('{"address": 830}').lookup ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function branchItem24071(x) {
  return storeWidth24072(x) +
    ownerPayment24055.length +
    auditAccount22811.length +
    checkTooltip23208.length +
    uploadPayment22836.length +
    viewSeries22849.length +
    cartCategory631.length +
    auditLimit0.length;
}
