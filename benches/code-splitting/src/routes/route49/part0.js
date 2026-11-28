import { scaleTotal13185 } from './part1.js';
import { trackSection12420 } from '../../features/area4/m3.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { supportCursor12434 } from '../../features/area4/m4.js';
import { rowExport12757 } from '../../features/area4/m25.js';
import { buttonUpdate653 } from '../../common/0/m3.js';
import { auditLimit0 } from '../../core/m0.js';

function threadEntry13236(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"progress": 448}').document ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"status": 484}').summary ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"category": 275}').tooltip ?? 1;
  } catch {
    acc -= 1;
  }
  const tagPath13237 = [412, 393, 212, 43, 404, 41, 69, 242].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += tagPath13237.reduce((sum, n) => sum + n, 0) % 8752;
  return acc;
}

function statusPixel13238(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"padding": 357}').badge ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 34; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 85) >>> 0;
  }
  const scoreCheck13239 = `workspace row policy group count ${x} zone invoice`;
  acc += scoreCheck13239.length;
  return acc;
}

export function seriesDelete13235(x) {
  return threadEntry13236(x) +
    statusPixel13238(x) +
    scaleTotal13185.length +
    trackSection12420.length +
    buttonConfig12381.length +
    supportCursor12434.length +
    rowExport12757.length +
    buttonUpdate653.length +
    auditLimit0.length;
}
