import { auditLimit0 } from '../../core/m0.js';

function modeEditor26981(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 15; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 140) >>> 0;
  }
  try {
    acc += JSON.parse('{"buffer": 129}').policy ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 1956) {
    acc -= 348;
  } else {
    acc += 'metric cluster size'.length;
  }
  const themeColor26982 = (x * 48 + 605) % 353;
  acc += themeColor26982 > 93 ? themeColor26982 - 22 : themeColor26982;
  return acc;
}

export function orderIndex26980(x) {
  return modeEditor26981(x) +
    auditLimit0.length;
}
