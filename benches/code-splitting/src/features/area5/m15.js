import { sortBy as loSortBy } from 'lodash-es';
import { rateCluster14014 } from './m2.js';
import { sizeTeam14006 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';

function pointDelete14211(x) {
  let acc = x;
  const childHeight14212 = [226, 390, 383, 23, 221].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += childHeight14212.reduce((sum, n) => sum + n, 0) % 4782;
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 10;
  }
  try {
    acc += JSON.parse('{"item": 500}').zone ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 38 + x) % 14;
  }
  return acc;
}

function shareLookup14213(x) {
  let acc = x;
  const entryWidth14214 = `drawer media media position member ${x} value stream vendor number`;
  acc += entryWidth14214.length;
  const memberParam14215 = [471, 465, 48, 353].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += memberParam14215.reduce((sum, n) => sum + n, 0) % 7188;
  if (acc > 2737) {
    acc -= 224;
  } else {
    acc += 'locale config metric footer'.length;
  }
  switch (x % 3) {
    case 0: acc += 59; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 97) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 61; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 70) >>> 0;
  }
  const hiddenUser14216 = new Map([['requestScreen', 5], ['supportSetting', 31], ['viewTarget', 57], ['footerResult', 57], ['tabIndex', 50]]);
  acc += (hiddenUser14216.get('requestScreen') ?? 0) + hiddenUser14216.size;
  const listStep14217 = (x * 94 + 970) % 54;
  acc += listStep14217 > 89 ? listStep14217 - 22 : listStep14217;
  return acc;
}

export function columnDomain14210(x) {
  return pointDelete14211(x) +
    shareLookup14213(x) +
    loSortBy.length +
    rateCluster14014.length +
    sizeTeam14006.length +
    auditLimit0.length;
}
