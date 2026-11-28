import { slotSection21002 } from './part3.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { blockIssue19187 } from '../../features/area8/m3.js';
import { popupCluster19293 } from '../../features/area8/m9.js';
import { emailClient19155 } from '../../features/area8/m1.js';
import { optionThread364 } from '../../core/m21.js';

function shareCancel21022(x) {
  let acc = x;
  if (acc > 2724) {
    acc -= 460;
  } else {
    acc += 'locale'.length;
  }
  const roleCache21023 = new Map([['activePrimary', 25], ['blockDomain', 18]]);
  acc += (roleCache21023.get('activePrimary') ?? 0) + roleCache21023.size;
  const dialogRegion21024 = [214, 493, 178].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += dialogRegion21024.reduce((sum, n) => sum + n, 0) % 348;
  const fileLabel21025 = (x * 38 + 366) % 163;
  acc += fileLabel21025 > 37 ? fileLabel21025 - 9 : fileLabel21025;
  const metricUpload21026 = (x * 23 + 828) % 167;
  acc += metricUpload21026 > 34 ? metricUpload21026 - 14 : metricUpload21026;
  for (let i = 0; i < 3; i++) {
    acc += (i * 76 + x) % 22;
  }
  switch (x % 4) {
    case 0: acc += 57; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 87) >>> 0;
  }
  if (acc > 214) {
    acc -= 201;
  } else {
    acc += 'action asset item'.length;
  }
  return acc;
}

export function summarySchedule21021(x) {
  return shareCancel21022(x) +
    slotSection21002.length +
    optionStatus19139.length +
    blockIssue19187.length +
    popupCluster19293.length +
    emailClient19155.length +
    optionThread364.length;
}
