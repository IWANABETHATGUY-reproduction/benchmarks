import { badgePolicy20221 } from './part1.js';
import { popupCluster19293 } from '../../features/area8/m9.js';
import { valueCode19200 } from '../../features/area8/m4.js';
import { shareDraft19304 } from '../../features/area8/m10.js';
import { contactLayout19406 } from '../../features/area8/m16.js';
import { cartCategory631 } from '../../common/0/m0.js';

function stepView20240(x) {
  let acc = x;
  const numberProject20241 = [21, 393, 98, 399, 245].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += numberProject20241.reduce((sum, n) => sum + n, 0) % 9611;
  switch (x % 5) {
    case 0: acc += 77; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 75) >>> 0;
  }
  const edgeFeature20242 = [363, 116, 114, 358].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += edgeFeature20242.reduce((sum, n) => sum + n, 0) % 7011;
  switch (x % 5) {
    case 0: acc += 33; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 104) >>> 0;
  }
  const cityApply20243 = [472, 151, 93, 134, 111].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += cityApply20243.reduce((sum, n) => sum + n, 0) % 8270;
  if (acc > 3006) {
    acc -= 263;
  } else {
    acc += 'team device'.length;
  }
  switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 124) >>> 0;
  }
  return acc;
}

function entryPixel20244(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 19 + x) % 9;
  }
  switch (x % 5) {
    case 0: acc += 43; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  const billingSetting20245 = new Map([['taskTab', 57], ['scheduleMerge', 44], ['pagePrice', 0]]);
  acc += (billingSetting20245.get('taskTab') ?? 0) + billingSetting20245.size;
  const layoutHeader20246 = `child result version color ${x} billing size token link`;
  acc += layoutHeader20246.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 29;
  }
  const projectFooter20247 = [412, 155, 311, 500, 234, 267, 139, 456].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += projectFooter20247.reduce((sum, n) => sum + n, 0) % 7707;
  return acc;
}

function deleteReport20248(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 3) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 208) >>> 0;
  }
  try {
    acc += JSON.parse('{"category": 335}').banner ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"mode": 737}').delete ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function edgeEntry20249(x) {
  let acc = x;
  const commentHandle20250 = [474, 337, 275, 464].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += commentHandle20250.reduce((sum, n) => sum + n, 0) % 7595;
  const handleList20251 = (x * 86 + 216) % 420;
  acc += handleList20251 > 159 ? handleList20251 - 18 : handleList20251;
  if (acc > 2802) {
    acc -= 888;
  } else {
    acc += 'footer'.length;
  }
  if (acc > 1936) {
    acc -= 646;
  } else {
    acc += 'contact parent display preview'.length;
  }
  return acc;
}

export function pathHidden20239(x) {
  return stepView20240(x) +
    entryPixel20244(x) +
    deleteReport20248(x) +
    edgeEntry20249(x) +
    badgePolicy20221.length +
    popupCluster19293.length +
    valueCode19200.length +
    shareDraft19304.length +
    contactLayout19406.length +
    cartCategory631.length;
}
