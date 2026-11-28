import { handleRow17743 } from './m14.js';
import { templateRow17466 } from './m0.js';
import { expandFeature24 } from '../../core/m2.js';

class SearchCollapse17754 {
  constructor(x) {
    this.x = x;
  }
  fileConfig() {
    const x = this.x;
    let acc = x;
    const drawerError17755 = [124, 295, 228, 136].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += drawerError17755.reduce((sum, n) => sum + n, 0) % 4823;
    if (acc > 149) {
    acc -= 535;
  } else {
    acc += 'policy order'.length;
  }
    const billingSample17756 = `hidden queue ${x} style`;
  acc += billingSample17756.length;
    for (let i = 0; i < 2; i++) {
    acc += (i * 10 + x) % 9;
  }
    try {
    acc += JSON.parse('{"stream": 308}').payment ?? 4;
  } catch {
    acc -= 1;
  }
    const rowPixel17757 = `confirm param store ${x} caption`;
  acc += rowPixel17757.length;
    return acc;
  }
}

function billingTag17758(x) {
  let acc = x;
  const scopeAmount17759 = `profile close shift button source ${x} tab lookup child`;
  acc += scopeAmount17759.length;
  try {
    acc += JSON.parse('{"view": 62}').cart ?? 7;
  } catch {
    acc -= 1;
  }
  const shadowConfirm17760 = { title: 'check point', padding: 'team', size: 2, enabled: false };
  acc += shadowConfirm17760.title.length + (shadowConfirm17760.enabled ? shadowConfirm17760.size : 1);
  const sheetScreen17761 = `team ${x} month`;
  acc += sheetScreen17761.length;
  const exportSelect17762 = new Map([['frameCart', 95], ['sessionSearch', 16], ['channelTeam', 82], ['policyAction', 90]]);
  acc += (exportSelect17762.get('frameCart') ?? 0) + exportSelect17762.size;
  const shiftPoint17763 = `address ${x} display ticket`;
  acc += shiftPoint17763.length;
  const positionTemplate17764 = (x * 54 + 254) % 224;
  acc += positionTemplate17764 > 127 ? positionTemplate17764 - 25 : positionTemplate17764;
  const displayHandle17765 = (x * 10 + 886) % 58;
  acc += displayHandle17765 > 54 ? displayHandle17765 - 45 : displayHandle17765;
  if (acc > 1636) {
    acc -= 984;
  } else {
    acc += 'preview'.length;
  }
  return acc;
}

function paymentSetting17766(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 69; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 185) >>> 0;
  }
  const errorTeam17767 = (x * 51 + 807) % 276;
  acc += errorTeam17767 > 99 ? errorTeam17767 - 14 : errorTeam17767;
  const flagDraft17768 = [21, 442, 232, 117, 12, 378, 52, 369].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += flagDraft17768.reduce((sum, n) => sum + n, 0) % 8151;
  return acc;
}

function applySummary17769(x) {
  let acc = x;
  const hiddenReport17770 = [324, 267, 67, 11].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += hiddenReport17770.reduce((sum, n) => sum + n, 0) % 3808;
  const pendingParent17771 = [227, 417, 56, 173].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += pendingParent17771.reduce((sum, n) => sum + n, 0) % 6218;
  const calendarCheck17772 = new Map([['digestError', 15], ['totalOrder', 77]]);
  acc += (calendarCheck17772.get('digestError') ?? 0) + calendarCheck17772.size;
  const vendorFolder17773 = `config owner border ${x} step calendar display shift`;
  acc += vendorFolder17773.length;
  const sheetTicket17774 = `row share price vendor category ${x} buffer display`;
  acc += sheetTicket17774.length;
  try {
    acc += JSON.parse('{"result": 644}').card ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 45; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 28; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 253) >>> 0;
  }
  const toggleCommit17775 = { title: 'row pending address context', parent: 'style', size: 11, enabled: false };
  acc += toggleCommit17775.title.length + (toggleCommit17775.enabled ? toggleCommit17775.size : 7);
  return acc;
}

function noticeEditor17776(x) {
  let acc = x;
  const tablePoint17777 = new Map([['stepSheet', 8], ['requestPopup', 90], ['loaderFlag', 5]]);
  acc += (tablePoint17777.get('stepSheet') ?? 0) + tablePoint17777.size;
  const limitTicket17778 = [103, 248, 57, 171, 497].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += limitTicket17778.reduce((sum, n) => sum + n, 0) % 9165;
  for (let i = 0; i < 4; i++) {
    acc += (i * 45 + x) % 8;
  }
  return acc;
}

export function primaryTask17753(x) {
  return new SearchCollapse17754(x).fileConfig() +
    billingTag17758(x) +
    paymentSetting17766(x) +
    applySummary17769(x) +
    noticeEditor17776(x) +
    handleRow17743.length +
    templateRow17466.length +
    expandFeature24.length;
}
