import { filter as rxFilter } from 'rxjs';
import { previewIssue28601 } from './m21.js';
import { boundDocument28260 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

class ProjectBuffer28766 {
  constructor(x) {
    this.x = x;
  }
  domainScale() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 9 + x) % 28;
  }
    const supportButton28767 = [24, 401, 59, 321].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += supportButton28767.reduce((sum, n) => sum + n, 0) % 8679;
    acc += this.threadOffset();
    return acc;
  }
  threadOffset() {
    const x = this.x;
    let acc = x;
    const handleCart28768 = (x * 29 + 712) % 497;
  acc += handleCart28768 > 59 ? handleCart28768 - 14 : handleCart28768;
    try {
    acc += JSON.parse('{"price": 639}').index ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function visibleIssue28769(x) {
  let acc = x;
  const dialogDelta28770 = new Map([['updateBuffer', 81], ['commentSession', 10], ['edgeStatus', 2], ['categoryWindow', 61]]);
  acc += (dialogDelta28770.get('updateBuffer') ?? 0) + dialogDelta28770.size;
  const paddingNumber28771 = { title: 'height sheet sample select', parent: 'comment', size: 13, enabled: false };
  acc += paddingNumber28771.title.length + (paddingNumber28771.enabled ? paddingNumber28771.size : 6);
  switch (x % 5) {
    case 0: acc += 18; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 7) >>> 0;
  }
  const clientRegion28772 = new Map([['childLoader', 88], ['policyDashboard', 57], ['stepResult', 70], ['sectionPayment', 55]]);
  acc += (clientRegion28772.get('childLoader') ?? 0) + clientRegion28772.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 35 + x) % 23;
  }
  const queryLayout28773 = `step price page ${x} route zone`;
  acc += queryLayout28773.length;
  return acc;
}

export function deleteLocale28765(x) {
  return new ProjectBuffer28766(x).domainScale() +
    visibleIssue28769(x) +
    rxFilter.length +
    previewIssue28601.length +
    boundDocument28260.length +
    auditLimit0.length;
}
