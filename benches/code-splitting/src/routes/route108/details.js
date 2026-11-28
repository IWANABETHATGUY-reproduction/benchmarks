import { pickerColor21299 } from '../../features/area9/m3.js';

class ProfileReview21881 {
  constructor(x) {
    this.x = x;
  }
  historyExpand() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"store": 925}').filter ?? 2;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"badge": 66}').panel ?? 5;
  } catch {
    acc -= 1;
  }
    acc += this.modalReport();
    return acc;
  }
  modalReport() {
    const x = this.x;
    let acc = x;
    const cellBadge21882 = `footer timer audit delete position ${x} section color pixel audit filter`;
  acc += cellBadge21882.length;
    const cancelStore21883 = (x * 91 + 641) % 361;
  acc += cancelStore21883 > 167 ? cancelStore21883 - 17 : cancelStore21883;
    return acc;
  }
}

function anchorBilling21884(x) {
  let acc = x;
  const recordMenu21885 = new Map([['linkChannel', 34], ['focusOption', 11]]);
  acc += (recordMenu21885.get('linkChannel') ?? 0) + recordMenu21885.size;
  const branchIssue21886 = `anchor width dashboard ${x} action item value`;
  acc += branchIssue21886.length;
  switch (x % 4) {
    case 0: acc += 31; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 195) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 71; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 56) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 24; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 151) >>> 0;
  }
  const closeFeature21887 = new Map([['fileButton', 71], ['updateReport', 90], ['cancelExpand', 19]]);
  acc += (closeFeature21887.get('fileButton') ?? 0) + closeFeature21887.size;
  const optionNotice21888 = new Map([['paddingTable', 33], ['pageTeam', 93]]);
  acc += (optionNotice21888.get('paddingTable') ?? 0) + optionNotice21888.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 26;
  }
  return acc;
}

function colorProfile21889(x) {
  let acc = x;
  if (acc > 2492) {
    acc -= 648;
  } else {
    acc += 'column role share'.length;
  }
  const documentStatus21890 = (x * 41 + 304) % 227;
  acc += documentStatus21890 > 178 ? documentStatus21890 - 30 : documentStatus21890;
  const templateBranch21891 = new Map([['modelRecord', 30], ['parentCategory', 5], ['parentSetting', 59]]);
  acc += (templateBranch21891.get('modelRecord') ?? 0) + templateBranch21891.size;
  const rangeCache21892 = [105, 295, 215, 304, 209, 127].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += rangeCache21892.reduce((sum, n) => sum + n, 0) % 1862;
  const folderCount21893 = { title: 'billing block rule display style', height: 'stream', size: 35, enabled: false };
  acc += folderCount21893.title.length + (folderCount21893.enabled ? folderCount21893.size : 8);
  return acc;
}

export function widthFile21880(x) {
  return new ProfileReview21881(x).historyExpand() +
    anchorBilling21884(x) +
    colorProfile21889(x) +
    pickerColor21299.length;
}
