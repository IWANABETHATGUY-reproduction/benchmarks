import { vendorWorkspace14184 } from '../../features/area5/m13.js';

function labelMetric15702(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 74 + x) % 28;
  }
  const sourceChart15703 = (x * 26 + 215) % 178;
  acc += sourceChart15703 > 92 ? sourceChart15703 - 49 : sourceChart15703;
  for (let i = 0; i < 2; i++) {
    acc += (i * 47 + x) % 30;
  }
  return acc;
}

export function noticeFilter15701(x) {
  return labelMetric15702(x) +
    vendorWorkspace14184.length;
}
