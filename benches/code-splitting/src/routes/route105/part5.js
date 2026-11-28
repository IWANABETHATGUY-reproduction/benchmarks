import { domainShift20957 } from './part6.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { paramMenu19386 } from '../../features/area8/m14.js';
import { auditLimit0 } from '../../core/m0.js';

function bannerPeriod20989(x) {
  let acc = x;
  const queueAsset20990 = (x * 5 + 50) % 55;
  acc += queueAsset20990 > 47 ? queueAsset20990 - 35 : queueAsset20990;
  switch (x % 3) {
    case 0: acc += 96; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 93) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 74 + x) % 19;
  }
  const hiddenStyle20991 = [4, 31, 114, 5, 455, 13, 166].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += hiddenStyle20991.reduce((sum, n) => sum + n, 0) % 5631;
  return acc;
}

export function dataOrder20988(x) {
  return bannerPeriod20989(x) +
    domainShift20957.length +
    optionStatus19139.length +
    paramMenu19386.length +
    auditLimit0.length;
}
