import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from './m0.js';

function lookupClient1048(x) {
  let acc = x;
  if (acc > 4838) {
    acc -= 79;
  } else {
    acc += 'plan request summary'.length;
  }
  try {
    acc += JSON.parse('{"size": 856}').frame ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 3 + x) % 11;
  }
  const hiddenSheet1049 = [67, 108, 171, 348, 232, 247, 88].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += hiddenSheet1049.reduce((sum, n) => sum + n, 0) % 5711;
  const amountSource1050 = `buffer ${x} digest thread`;
  acc += amountSource1050.length;
  const titleSession1051 = (x * 46 + 599) % 352;
  acc += titleSession1051 > 157 ? titleSession1051 - 15 : titleSession1051;
  const optionPopup1052 = (x * 65 + 638) % 129;
  acc += optionPopup1052 > 32 ? optionPopup1052 - 35 : optionPopup1052;
  switch (x % 4) {
    case 0: acc += 34; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 9) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 28;
  }
  return acc;
}

class RangeTitle1053 {
  constructor(x) {
    this.x = x;
  }
  closeList() {
    const x = this.x;
    let acc = x;
    const sizePreview1054 = (x * 88 + 197) % 257;
  acc += sizePreview1054 > 14 ? sizePreview1054 - 13 : sizePreview1054;
    const tokenBuffer1055 = `popup file ${x} position zone section`;
  acc += tokenBuffer1055.length;
    const requestStatus1056 = (x * 96 + 631) % 145;
  acc += requestStatus1056 > 26 ? requestStatus1056 - 40 : requestStatus1056;
    return acc;
  }
}

function cardColumn1057(x) {
  let acc = x;
  const digestTicket1058 = `tab path ${x} metric`;
  acc += digestTicket1058.length;
  const marginConfig1059 = { title: 'banner record', preview: 'chart', size: 32, enabled: true };
  acc += marginConfig1059.title.length + (marginConfig1059.enabled ? marginConfig1059.size : 7);
  return acc;
}

export function calendarTrack1047(x) {
  return lookupClient1048(x) +
    new RangeTitle1053(x).closeList() +
    cardColumn1057(x) +
    auditLimit0.length +
    cartCategory631.length;
}
