import { optionEdge69 } from '../../core/m4.js';
import { routeMerge531 } from '../../core/m34.js';
import { drawerMargin665 } from '../0/m5.js';

function blockDate2360(x) {
  let acc = x;
  const heightVersion2361 = new Map([['checkValue', 91], ['hoverSession', 29], ['fieldDelta', 2], ['zoneMember', 86]]);
  acc += (heightVersion2361.get('checkValue') ?? 0) + heightVersion2361.size;
  const indexQuota2362 = `shift folder domain period ${x} margin`;
  acc += indexQuota2362.length;
  try {
    acc += JSON.parse('{"value": 830}').task ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"slot": 217}').edge ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 15;
  }
  return acc;
}

function shadowModal2363(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 19;
  }
  const flagConfirm2364 = (x * 67 + 430) % 162;
  acc += flagConfirm2364 > 179 ? flagConfirm2364 - 32 : flagConfirm2364;
  switch (x % 5) {
    case 0: acc += 55; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 247) >>> 0;
  }
  const optionFormat2365 = new Map([['debounceDisplay', 94], ['marginLoader', 24]]);
  acc += (optionFormat2365.get('debounceDisplay') ?? 0) + optionFormat2365.size;
  return acc;
}

export function exportBalance2359(x) {
  return blockDate2360(x) +
    shadowModal2363(x) +
    optionEdge69.length +
    routeMerge531.length +
    drawerMargin665.length;
}
