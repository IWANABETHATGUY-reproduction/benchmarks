import { styleClose17514 } from '../../features/area7/m2.js';
import { pathField17797 } from '../../features/area7/m18.js';
import { shiftSize17631 } from '../../features/area7/m8.js';
import { quotaDevice724 } from '../../common/0/m9.js';
import { auditLimit0 } from '../../core/m0.js';

function previewDelete18776(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 80; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 96) >>> 0;
  }
  const closeEntry18777 = [176, 136, 45, 9, 247, 148, 190, 144].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += closeEntry18777.reduce((sum, n) => sum + n, 0) % 9732;
  const storePicker18778 = [489, 182, 272].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += storePicker18778.reduce((sum, n) => sum + n, 0) % 3952;
  switch (x % 5) {
    case 0: acc += 26; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 135) >>> 0;
  }
  const anchorAccount18779 = (x * 82 + 179) % 151;
  acc += anchorAccount18779 > 133 ? anchorAccount18779 - 17 : anchorAccount18779;
  return acc;
}

class ParamTimer18780 {
  constructor(x) {
    this.x = x;
  }
  branchDraft() {
    const x = this.x;
    let acc = x;
    const framePopup18781 = new Map([['requestRow', 20], ['periodValue', 94]]);
  acc += (framePopup18781.get('requestRow') ?? 0) + framePopup18781.size;
    const recordSupport18782 = new Map([['streamColumn', 5], ['datePlan', 67], ['dateEmail', 32], ['formatVersion', 51], ['trendFlag', 48]]);
  acc += (recordSupport18782.get('streamColumn') ?? 0) + recordSupport18782.size;
    if (acc > 2916) {
    acc -= 890;
  } else {
    acc += 'trend visible'.length;
  }
    return acc;
  }
}

export function supportPopup18775(x) {
  return previewDelete18776(x) +
    new ParamTimer18780(x).branchDraft() +
    styleClose17514.length +
    pathField17797.length +
    shiftSize17631.length +
    quotaDevice724.length +
    auditLimit0.length;
}
