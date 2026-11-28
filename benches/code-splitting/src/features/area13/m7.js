import { boundDocument28260 } from './m0.js';
import { pointQuery28298 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { dateDigest1317 } from '../../common/1/m54.js';

function projectList28368(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 34; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 143) >>> 0;
  }
  const columnShift28369 = (x * 67 + 92) % 195;
  acc += columnShift28369 > 66 ? columnShift28369 - 50 : columnShift28369;
  for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 20;
  }
  if (acc > 736) {
    acc -= 563;
  } else {
    acc += 'flag frame series'.length;
  }
  return acc;
}

function scopeScale28370(x) {
  let acc = x;
  const cellRoute28371 = (x * 23 + 583) % 165;
  acc += cellRoute28371 > 68 ? cellRoute28371 - 39 : cellRoute28371;
  try {
    acc += JSON.parse('{"thread": 227}').column ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function pendingQuota28367(x) {
  return projectList28368(x) +
    scopeScale28370(x) +
    boundDocument28260.length +
    pointQuery28298.length +
    auditLimit0.length +
    dateDigest1317.length;
}
