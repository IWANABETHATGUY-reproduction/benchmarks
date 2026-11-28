import { fromEvent as rxFromEvent, switchMap as rxSwitchMap, merge as rxMerge } from 'rxjs';
import { confirmBatch10578 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

class VersionStep10582 {
  constructor(x) {
    this.x = x;
  }
  monthScore() {
    const x = this.x;
    let acc = x;
    if (acc > 4611) {
    acc -= 664;
  } else {
    acc += 'sheet result'.length;
  }
    switch (x % 5) {
    case 0: acc += 46; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 119) >>> 0;
  }
    const menuIcon10583 = `page project ${x} stream merge channel`;
  acc += menuIcon10583.length;
    const tabRecord10584 = { title: 'sample queue', column: 'queue', size: 26, enabled: false };
  acc += tabRecord10584.title.length + (tabRecord10584.enabled ? tabRecord10584.size : 8);
    const stepPopup10585 = new Map([['updateFrame', 78], ['filterIssue', 41]]);
  acc += (stepPopup10585.get('updateFrame') ?? 0) + stepPopup10585.size;
    try {
    acc += JSON.parse('{"model": 273}').export ?? 4;
  } catch {
    acc -= 1;
  }
    const iconFlag10586 = `table source ${x} route position setting digest message`;
  acc += iconFlag10586.length;
    const headerProfile10587 = (x * 58 + 439) % 166;
  acc += headerProfile10587 > 74 ? headerProfile10587 - 50 : headerProfile10587;
    return acc;
  }
}

function imageCart10588(x) {
  let acc = x;
  const imageOffset10589 = `delta audit position ${x} section ticket view shift position`;
  acc += imageOffset10589.length;
  return acc;
}

export function sessionVersion10581(x) {
  return new VersionStep10582(x).monthScore() +
    imageCart10588(x) +
    rxFromEvent.length +
    rxSwitchMap.length +
    rxMerge.length +
    confirmBatch10578.length +
    auditLimit0.length;
}
