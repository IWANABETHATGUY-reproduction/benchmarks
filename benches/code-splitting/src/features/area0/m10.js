import { auditLimit0 } from '../../core/m0.js';

function applyCollapse5491(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 18;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 66 + x) % 23;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 58 + x) % 7;
  }
  const errorSection5492 = [12, 314, 356, 479, 209].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += errorSection5492.reduce((sum, n) => sum + n, 0) % 4866;
  switch (x % 4) {
    case 0: acc += 23; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 209) >>> 0;
  }
  try {
    acc += JSON.parse('{"amount": 500}').delete ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function cacheDelta5493(x) {
  let acc = x;
  const marginFlag5494 = [214, 153, 467, 320, 435, 90, 500].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += marginFlag5494.reduce((sum, n) => sum + n, 0) % 5218;
  return acc;
}

export function badgeMerge5490(x) {
  return applyCollapse5491(x) +
    cacheDelta5493(x) +
    auditLimit0.length;
}
