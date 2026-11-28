import { headerQuery26418 } from './m0.js';
import { contentHidden167 } from '../../core/m11.js';

function policyTitle26666(x) {
  let acc = x;
  const screenVendor26667 = `delete cursor merge ${x} size parent`;
  acc += screenVendor26667.length;
  try {
    acc += JSON.parse('{"project": 904}').event ?? 8;
  } catch {
    acc -= 1;
  }
  const checkScore26668 = [343, 42, 360, 78, 65].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += checkScore26668.reduce((sum, n) => sum + n, 0) % 1081;
  const collapseDraft26669 = [135, 166, 184].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += collapseDraft26669.reduce((sum, n) => sum + n, 0) % 854;
  return acc;
}

function balanceDate26670(x) {
  let acc = x;
  if (acc > 2808) {
    acc -= 169;
  } else {
    acc += 'apply'.length;
  }
  return acc;
}

export function dialogInput26665(x) {
  return policyTitle26666(x) +
    balanceDate26670(x) +
    headerQuery26418.length +
    contentHidden167.length;
}
