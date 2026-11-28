import { expandFeature24 } from '../../core/m2.js';

function documentRule12653(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 100) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 14;
  }
  try {
    acc += JSON.parse('{"comment": 600}').policy ?? 5;
  } catch {
    acc -= 1;
  }
  const regionAction12654 = (x * 21 + 333) % 169;
  acc += regionAction12654 > 130 ? regionAction12654 - 9 : regionAction12654;
  const localeSearch12655 = [348, 437, 226, 345, 267, 82, 178, 220].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += localeSearch12655.reduce((sum, n) => sum + n, 0) % 6303;
  const closeBound12656 = [42, 295, 10, 252, 251, 442, 148, 388].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += closeBound12656.reduce((sum, n) => sum + n, 0) % 2525;
  try {
    acc += JSON.parse('{"cluster": 571}').style ?? 2;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 4; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 253) >>> 0;
  }
  return acc;
}

export function deleteCollapse12652(x) {
  return documentRule12653(x) +
    expandFeature24.length;
}
