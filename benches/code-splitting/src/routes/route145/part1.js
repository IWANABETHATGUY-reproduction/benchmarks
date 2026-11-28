import { borderDebounce27215 } from './part2.js';
import { customerFormat26487 } from '../../features/area12/m5.js';
import { reviewWidth26444 } from '../../features/area12/m2.js';
import { buttonUpdate653 } from '../../common/0/m3.js';
import { auditLimit0 } from '../../core/m0.js';

function modalSection27228(x) {
  let acc = x;
  const screenFilter27229 = [233, 107, 182, 247, 317, 220, 101, 59].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += screenFilter27229.reduce((sum, n) => sum + n, 0) % 155;
  const themeMargin27230 = { title: 'region mode digest hover', focus: 'footer', size: 51, enabled: false };
  acc += themeMargin27230.title.length + (themeMargin27230.enabled ? themeMargin27230.size : 3);
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 255) >>> 0;
  }
  try {
    acc += JSON.parse('{"profile": 565}').modal ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 365) {
    acc -= 838;
  } else {
    acc += 'session stream menu'.length;
  }
  switch (x % 3) {
    case 0: acc += 22; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 242) >>> 0;
  }
  return acc;
}

export function targetApply27227(x) {
  return modalSection27228(x) +
    borderDebounce27215.length +
    customerFormat26487.length +
    reviewWidth26444.length +
    buttonUpdate653.length +
    auditLimit0.length;
}
