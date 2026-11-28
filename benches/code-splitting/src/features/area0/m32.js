import { uniqBy as loUniqBy, debounce as loDebounce } from 'lodash-es';
import { auditLimit0 } from '../../core/m0.js';

function progressTable5880(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 1; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 42) >>> 0;
  }
  try {
    acc += JSON.parse('{"series": 126}').request ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 4; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 8) >>> 0;
  }
  if (acc > 821) {
    acc -= 335;
  } else {
    acc += 'timer series button select'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 67 + x) % 24;
  }
  return acc;
}

function sessionAccount5881(x) {
  let acc = x;
  const styleChild5882 = (x * 43 + 812) % 245;
  acc += styleChild5882 > 57 ? styleChild5882 - 34 : styleChild5882;
  const sheetChannel5883 = `dashboard input ${x} route review debounce`;
  acc += sheetChannel5883.length;
  const closeNumber5884 = [485, 39, 480, 192, 315, 278, 490].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += closeNumber5884.reduce((sum, n) => sum + n, 0) % 1755;
  const fileBranch5885 = [435, 401, 39, 54, 43, 116, 156].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += fileBranch5885.reduce((sum, n) => sum + n, 0) % 5361;
  for (let i = 0; i < 2; i++) {
    acc += (i * 25 + x) % 13;
  }
  if (acc > 365) {
    acc -= 903;
  } else {
    acc += 'cluster icon profile'.length;
  }
  const slotWidth5886 = (x * 96 + 814) % 285;
  acc += slotWidth5886 > 124 ? slotWidth5886 - 45 : slotWidth5886;
  return acc;
}

export function periodHidden5879(x) {
  return progressTable5880(x) +
    sessionAccount5881(x) +
    loUniqBy.length +
    loDebounce.length +
    auditLimit0.length;
}
