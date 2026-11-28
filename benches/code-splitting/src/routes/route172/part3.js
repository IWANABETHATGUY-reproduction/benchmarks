import { activeProject30950 } from './part4.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { filterChart29888 } from '../../features/area14/m1.js';
import { debounceThread29931 } from '../../features/area14/m4.js';
import { focusTarget29987 } from '../../features/area14/m9.js';
import { sizeCell8 } from '../../core/m1.js';

function cellVersion30963(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 12 + x) % 13;
  }
  const ticketModel30964 = `pixel ${x} menu series commit view`;
  acc += ticketModel30964.length;
  try {
    acc += JSON.parse('{"primary": 471}').range ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 24 + x) % 15;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 64 + x) % 31;
  }
  switch (x % 5) {
    case 0: acc += 29; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 106) >>> 0;
  }
  return acc;
}

function folderTeam30965(x) {
  let acc = x;
  const focusQueue30966 = (x * 76 + 171) % 31;
  acc += focusQueue30966 > 47 ? focusQueue30966 - 44 : focusQueue30966;
  switch (x % 3) {
    case 0: acc += 37; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 4) >>> 0;
  }
  const headerInput30967 = new Map([['blockEntry', 8], ['commitSource', 97], ['templateEntry', 9]]);
  acc += (headerInput30967.get('blockEntry') ?? 0) + headerInput30967.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 8;
  }
  const positionCart30968 = new Map([['categoryVersion', 40], ['orderLookup', 2], ['projectCode', 85], ['batchTeam', 24]]);
  acc += (positionCart30968.get('categoryVersion') ?? 0) + positionCart30968.size;
  try {
    acc += JSON.parse('{"caption": 645}').layout ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 1834) {
    acc -= 345;
  } else {
    acc += 'visible config vendor'.length;
  }
  const handleOwner30969 = [187, 231, 236, 261, 445].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += handleOwner30969.reduce((sum, n) => sum + n, 0) % 2529;
  return acc;
}

export function queueBuffer30962(x) {
  return cellVersion30963(x) +
    folderTeam30965(x) +
    activeProject30950.length +
    dialogTooltip29882.length +
    filterChart29888.length +
    debounceThread29931.length +
    focusTarget29987.length +
    sizeCell8.length;
}
