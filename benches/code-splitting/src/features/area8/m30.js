import { switchMap as rxSwitchMap } from 'rxjs';
import { contentHidden167 } from '../../core/m11.js';

class PolicyClose19670 {
  constructor(x) {
    this.x = x;
  }
  modalPending() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"result": 634}').menu ?? 1;
  } catch {
    acc -= 1;
  }
    const versionPopup19671 = [360, 33, 85, 145, 209, 416, 385].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += versionPopup19671.reduce((sum, n) => sum + n, 0) % 1354;
    acc += this.localeSchedule();
    acc += this.groupRegion();
    return acc;
  }
  localeSchedule() {
    const x = this.x;
    let acc = x;
    const auditReport19672 = { title: 'input branch pixel tooltip active input', span: 'notice', size: 43, enabled: false };
  acc += auditReport19672.title.length + (auditReport19672.enabled ? auditReport19672.size : 8);
    const dialogHidden19673 = `cart billing data ${x} score param score`;
  acc += dialogHidden19673.length;
    return acc;
  }
  groupRegion() {
    const x = this.x;
    let acc = x;
    const uploadAnchor19674 = { title: 'pending color plan', position: 'width', size: 61, enabled: false };
  acc += uploadAnchor19674.title.length + (uploadAnchor19674.enabled ? uploadAnchor19674.size : 1);
    for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 16;
  }
    return acc;
  }
}

function balanceCursor19675(x) {
  let acc = x;
  const fieldWindow19676 = new Map([['featureRange', 44], ['displayIssue', 61]]);
  acc += (fieldWindow19676.get('featureRange') ?? 0) + fieldWindow19676.size;
  const labelHistory19677 = `modal code handle status ${x} cell contact select member export`;
  acc += labelHistory19677.length;
  const listCart19678 = { title: 'collapse focus popup price payment drawer', sheet: 'dashboard', size: 56, enabled: true };
  acc += listCart19678.title.length + (listCart19678.enabled ? listCart19678.size : 8);
  return acc;
}

export function policyDebounce19669(x) {
  return new PolicyClose19670(x).modalPending() +
    balanceCursor19675(x) +
    rxSwitchMap.length +
    contentHidden167.length;
}
