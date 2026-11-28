import { pendingThread7150 } from './part2.js';
import { totalMenu5512 } from '../../features/area0/m12.js';
import { profileChart5404 } from '../../features/area0/m2.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { auditLimit0 } from '../../core/m0.js';

function assetInvoice7160(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 54; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 102) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 67 + x) % 8;
  }
  const marginRecord7161 = [202, 288, 38, 243, 252, 156].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += marginRecord7161.reduce((sum, n) => sum + n, 0) % 6641;
  const optionBorder7162 = new Map([['hoverUpload', 70], ['routeTrack', 76], ['frameCustomer', 67], ['tagShift', 32]]);
  acc += (optionBorder7162.get('hoverUpload') ?? 0) + optionBorder7162.size;
  const confirmFlag7163 = new Map([['cardDraft', 87], ['rolePlan', 54], ['commentSession', 23], ['hoverDetail', 67]]);
  acc += (confirmFlag7163.get('cardDraft') ?? 0) + confirmFlag7163.size;
  return acc;
}

export function recordChild7159(x) {
  return assetInvoice7160(x) +
    pendingThread7150.length +
    totalMenu5512.length +
    profileChart5404.length +
    metricInput5399.length +
    auditLimit0.length;
}
