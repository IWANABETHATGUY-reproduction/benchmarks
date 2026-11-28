import { eventDisplay156 } from '../../core/m10.js';
import { sizeCell8 } from '../../core/m1.js';
import { cartCategory631 } from '../0/m0.js';

function statusBatch2227(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"loader": 505}').header ?? 6;
  } catch {
    acc -= 1;
  }
  const activeTotal2228 = [3, 136, 399, 254, 95, 214, 385].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += activeTotal2228.reduce((sum, n) => sum + n, 0) % 1215;
  const rateParam2229 = [375, 237, 117].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += rateParam2229.reduce((sum, n) => sum + n, 0) % 9368;
  if (acc > 4984) {
    acc -= 220;
  } else {
    acc += 'lookup group cell option'.length;
  }
  const dataTask2230 = `caption limit width ${x} request step`;
  acc += dataTask2230.length;
  return acc;
}

function hiddenCommit2231(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 75 + x) % 28;
  }
  const seriesApply2232 = [215, 299, 439, 487].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += seriesApply2232.reduce((sum, n) => sum + n, 0) % 2156;
  if (acc > 3042) {
    acc -= 548;
  } else {
    acc += 'role image'.length;
  }
  const sourceAmount2233 = (x * 69 + 954) % 383;
  acc += sourceAmount2233 > 87 ? sourceAmount2233 - 4 : sourceAmount2233;
  const policyBilling2234 = new Map([['totalQueue', 17], ['scheduleMedia', 87], ['pendingMargin', 80], ['streamChild', 93], ['optionScore', 1]]);
  acc += (policyBilling2234.get('totalQueue') ?? 0) + policyBilling2234.size;
  try {
    acc += JSON.parse('{"display": 933}').audit ?? 2;
  } catch {
    acc -= 1;
  }
  const parentToken2235 = [251, 23, 296, 318, 232].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += parentToken2235.reduce((sum, n) => sum + n, 0) % 6677;
  try {
    acc += JSON.parse('{"record": 371}').billing ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function frameQueue2226(x) {
  return statusBatch2227(x) +
    hiddenCommit2231(x) +
    eventDisplay156.length +
    sizeCell8.length +
    cartCategory631.length;
}
