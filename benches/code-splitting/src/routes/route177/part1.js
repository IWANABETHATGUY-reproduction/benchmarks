import { domainIndex31378 } from './part2.js';
import { labelError30472 } from '../../features/area14/m37.js';
import { numberCursor30127 } from '../../features/area14/m19.js';
import { accountMetric29926 } from '../../features/area14/m3.js';
import { slotPreview29969 } from '../../features/area14/m7.js';
import { primaryStatus1502 } from '../../common/1/m66.js';

function heightPopup31386(x) {
  let acc = x;
  const summarySample31387 = (x * 8 + 925) % 158;
  acc += summarySample31387 > 115 ? summarySample31387 - 27 : summarySample31387;
  const pathCancel31388 = { title: 'card step result result', order: 'view', size: 36, enabled: true };
  acc += pathCancel31388.title.length + (pathCancel31388.enabled ? pathCancel31388.size : 7);
  const edgeClient31389 = `commit record child picker ${x} upload search visible export`;
  acc += edgeClient31389.length;
  return acc;
}

function categoryClient31390(x) {
  let acc = x;
  const formatIssue31391 = new Map([['actionFolder', 5], ['planMenu', 13]]);
  acc += (formatIssue31391.get('actionFolder') ?? 0) + formatIssue31391.size;
  if (acc > 3407) {
    acc -= 688;
  } else {
    acc += 'tooltip period'.length;
  }
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 40) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 77; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 49) >>> 0;
  }
  const applyDialog31392 = [134, 140, 297].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += applyDialog31392.reduce((sum, n) => sum + n, 0) % 9768;
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 14;
  }
  return acc;
}

export function childSection31385(x) {
  return heightPopup31386(x) +
    categoryClient31390(x) +
    domainIndex31378.length +
    labelError30472.length +
    numberCursor30127.length +
    accountMetric29926.length +
    slotPreview29969.length +
    primaryStatus1502.length;
}
