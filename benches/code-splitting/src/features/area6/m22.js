import { endOfMonth as dfEndOfMonth } from 'date-fns';
import { noticeStatus15708 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';
import { teamFrame689 } from '../../common/0/m8.js';

class DataCache16001 {
  constructor(x) {
    this.x = x;
  }
  amountPreview() {
    const x = this.x;
    let acc = x;
    const sortQuery16002 = `region ${x} version file session limit close`;
  acc += sortQuery16002.length;
    for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 31;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 12 + x) % 20;
  }
    const hiddenAction16003 = `batch section ${x} branch footer child modal`;
  acc += hiddenAction16003.length;
    switch (x % 4) {
    case 0: acc += 27; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 51) >>> 0;
  }
    acc += this.fileStore();
    return acc;
  }
  fileStore() {
    const x = this.x;
    let acc = x;
    const statusShift16004 = `track index cart ${x} item event margin`;
  acc += statusShift16004.length;
    const draftTotal16005 = { title: 'quota calendar customer', point: 'link', size: 10, enabled: false };
  acc += draftTotal16005.title.length + (draftTotal16005.enabled ? draftTotal16005.size : 3);
    const sortSearch16006 = (x * 84 + 947) % 78;
  acc += sortSearch16006 > 154 ? sortSearch16006 - 49 : sortSearch16006;
    const actionWorkspace16007 = { title: 'date list query queue slot header', param: 'cart', size: 50, enabled: false };
  acc += actionWorkspace16007.title.length + (actionWorkspace16007.enabled ? actionWorkspace16007.size : 4);
    for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 19;
  }
    return acc;
  }
}

function cityTeam16008(x) {
  let acc = x;
  const digestQueue16009 = { title: 'target share feature', tag: 'rate', size: 61, enabled: false };
  acc += digestQueue16009.title.length + (digestQueue16009.enabled ? digestQueue16009.size : 4);
  const widthExport16010 = [311, 289, 138, 343, 404].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += widthExport16010.reduce((sum, n) => sum + n, 0) % 8831;
  try {
    acc += JSON.parse('{"row": 962}').document ?? 4;
  } catch {
    acc -= 1;
  }
  const activeVersion16011 = `ticket request ${x} active`;
  acc += activeVersion16011.length;
  return acc;
}

export function windowLink16000(x) {
  return new DataCache16001(x).amountPreview() +
    cityTeam16008(x) +
    dfEndOfMonth.length +
    noticeStatus15708.length +
    auditLimit0.length +
    teamFrame689.length;
}
