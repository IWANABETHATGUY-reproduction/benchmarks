import { cursorToken87 } from '../../core/m5.js';

function digestMember21736(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 32 + x) % 12;
  }
  switch (x % 3) {
    case 0: acc += 29; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 164) >>> 0;
  }
  const pathExport21737 = [414, 269, 254].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += pathExport21737.reduce((sum, n) => sum + n, 0) % 5462;
  const channelHover21738 = [483, 325, 381].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += channelHover21738.reduce((sum, n) => sum + n, 0) % 5566;
  switch (x % 4) {
    case 0: acc += 14; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 90) >>> 0;
  }
  return acc;
}

function policyCommit21739(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"payment": 104}').track ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 2385) {
    acc -= 454;
  } else {
    acc += 'item entry'.length;
  }
  const featureSpan21740 = `model banner invoice page ${x} profile address`;
  acc += featureSpan21740.length;
  switch (x % 5) {
    case 0: acc += 17; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 187) >>> 0;
  }
  return acc;
}

function applyFlag21741(x) {
  let acc = x;
  const bufferCommit21742 = [412, 406, 59, 99, 55, 457].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += bufferCommit21742.reduce((sum, n) => sum + n, 0) % 125;
  if (acc > 1500) {
    acc -= 953;
  } else {
    acc += 'token'.length;
  }
  return acc;
}

export function lookupMode21735(x) {
  return digestMember21736(x) +
    policyCommit21739(x) +
    applyFlag21741(x) +
    cursorToken87.length;
}
