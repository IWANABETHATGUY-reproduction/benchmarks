import { buttonPrimary22600 } from './part2.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { pickerColor21299 } from '../../features/area9/m3.js';
import { boundSort21681 } from '../../features/area9/m31.js';
import { offsetRule21423 } from '../../features/area9/m12.js';
import { rowContext254 } from '../../core/m15.js';

function userTimer22606(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 30 + x) % 16;
  }
  if (acc > 2558) {
    acc -= 332;
  } else {
    acc += 'theme timer position'.length;
  }
  const rateChart22607 = `source ${x} month member drawer issue invoice`;
  acc += rateChart22607.length;
  const dataCount22608 = [331, 202, 305, 272, 81, 233, 317, 334].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += dataCount22608.reduce((sum, n) => sum + n, 0) % 5007;
  return acc;
}

function groupTemplate22609(x) {
  let acc = x;
  const accountDevice22610 = [347, 161, 93, 224, 85].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += accountDevice22610.reduce((sum, n) => sum + n, 0) % 6808;
  try {
    acc += JSON.parse('{"audit": 39}').model ?? 1;
  } catch {
    acc -= 1;
  }
  const paymentVersion22611 = new Map([['expandDigest', 54], ['paddingTrack', 17]]);
  acc += (paymentVersion22611.get('expandDigest') ?? 0) + paymentVersion22611.size;
  const parentShadow22612 = (x * 17 + 291) % 245;
  acc += parentShadow22612 > 45 ? parentShadow22612 - 43 : parentShadow22612;
  switch (x % 4) {
    case 0: acc += 17; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 49) >>> 0;
  }
  return acc;
}

export function orderBlock22605(x) {
  return userTimer22606(x) +
    groupTemplate22609(x) +
    buttonPrimary22600.length +
    domainBadge21248.length +
    pickerColor21299.length +
    boundSort21681.length +
    offsetRule21423.length +
    rowContext254.length;
}
