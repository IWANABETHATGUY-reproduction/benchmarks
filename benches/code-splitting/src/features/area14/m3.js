import { updateHover266 } from '../../core/m16.js';

function visibleConfig29927(x) {
  let acc = x;
  const targetCommit29928 = [400, 494, 187, 11, 451, 444].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += targetCommit29928.reduce((sum, n) => sum + n, 0) % 8222;
  try {
    acc += JSON.parse('{"rate": 834}').debounce ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"block": 846}').drawer ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"caption": 636}').input ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function orderFooter29929(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 84; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  const emailUpload29930 = (x * 72 + 606) % 211;
  acc += emailUpload29930 > 12 ? emailUpload29930 - 35 : emailUpload29930;
  switch (x % 3) {
    case 0: acc += 96; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 238) >>> 0;
  }
  return acc;
}

export function accountMetric29926(x) {
  return visibleConfig29927(x) +
    orderFooter29929(x) +
    updateHover266.length;
}
