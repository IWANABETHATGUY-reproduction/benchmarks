import { addDays as dfAddDays, startOfWeek as dfStartOfWeek } from 'date-fns';
import { auditLimit0 } from '../../core/m0.js';

class AuditCategory16228 {
  constructor(x) {
    this.x = x;
  }
  branchDialog() {
    const x = this.x;
    let acc = x;
    const anchorPopup16229 = `check cursor width date ${x} handle`;
  acc += anchorPopup16229.length;
    acc += this.billingChild();
    acc += this.titleBuffer();
    return acc;
  }
  billingChild() {
    const x = this.x;
    let acc = x;
    const teamMerge16230 = { title: 'popup popup tooltip merge date', billing: 'digest', size: 40, enabled: true };
  acc += teamMerge16230.title.length + (teamMerge16230.enabled ? teamMerge16230.size : 7);
    return acc;
  }
  titleBuffer() {
    const x = this.x;
    let acc = x;
    const categoryStyle16231 = new Map([['commentHidden', 36], ['cellNumber', 13], ['digestUpdate', 5], ['documentTab', 14]]);
  acc += (categoryStyle16231.get('commentHidden') ?? 0) + categoryStyle16231.size;
    return acc;
  }
}

export function pageCount16227(x) {
  return new AuditCategory16228(x).branchDialog() +
    dfAddDays.length +
    dfStartOfWeek.length +
    auditLimit0.length;
}
