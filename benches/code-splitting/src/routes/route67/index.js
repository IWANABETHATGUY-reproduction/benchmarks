import { primarySetting15381 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function shareTitle15408(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"token": 226}').review ?? 1;
  } catch {
    acc -= 1;
  }
  const marginRequest15409 = (x * 94 + 344) % 337;
  acc += marginRequest15409 > 179 ? marginRequest15409 - 15 : marginRequest15409;
  for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 15;
  }
  const dialogQuota15410 = new Map([['bufferButton', 60], ['batchInput', 20], ['stepBound', 20], ['orderLocale', 34]]);
  acc += (dialogQuota15410.get('bufferButton') ?? 0) + dialogQuota15410.size;
  switch (x % 5) {
    case 0: acc += 73; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 202) >>> 0;
  }
  return acc;
}

export function queryLayout15407(x) {
  return shareTitle15408(x) +
    primarySetting15381.length +
    auditLimit0.length;
}

export default function render(x) {
  return queryLayout15407(x);
}
