import { batchTeam26461 } from './m3.js';
import { auditLimit0 } from '../../core/m0.js';
import { quotaDevice724 } from '../../common/0/m9.js';

function scopePixel26551(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 18;
  }
  const balanceButton26552 = `bound bound ${x} pending customer folder`;
  acc += balanceButton26552.length;
  const tableDrawer26553 = (x * 10 + 189) % 21;
  acc += tableDrawer26553 > 66 ? tableDrawer26553 - 42 : tableDrawer26553;
  return acc;
}

function regionPicker26554(x) {
  let acc = x;
  if (acc > 1853) {
    acc -= 359;
  } else {
    acc += 'theme'.length;
  }
  if (acc > 3683) {
    acc -= 653;
  } else {
    acc += 'border asset page region'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 11;
  }
  const historyLookup26555 = [396, 416, 327].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += historyLookup26555.reduce((sum, n) => sum + n, 0) % 7752;
  const sortHandle26556 = (x * 9 + 283) % 102;
  acc += sortHandle26556 > 87 ? sortHandle26556 - 4 : sortHandle26556;
  const sampleChart26557 = new Map([['reviewRequest', 92], ['columnMargin', 19], ['memberOption', 41], ['scoreMerge', 98]]);
  acc += (sampleChart26557.get('reviewRequest') ?? 0) + sampleChart26557.size;
  return acc;
}

export function contentDrawer26550(x) {
  return scopePixel26551(x) +
    regionPicker26554(x) +
    batchTeam26461.length +
    auditLimit0.length +
    quotaDevice724.length;
}
