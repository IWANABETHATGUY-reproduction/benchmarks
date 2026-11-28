import { filterExpand20600 } from './part1.js';
import { chartScreen19391 } from '../../features/area8/m15.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function timerPage20734(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 23 + x) % 26;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 54 + x) % 13;
  }
  const borderCustomer20735 = [354, 287, 185, 8, 272, 295, 79].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += borderCustomer20735.reduce((sum, n) => sum + n, 0) % 3301;
  if (acc > 2988) {
    acc -= 980;
  } else {
    acc += 'request handle cache param'.length;
  }
  return acc;
}

function togglePanel20736(x) {
  let acc = x;
  const editorRegion20737 = `calendar ${x} sample cursor`;
  acc += editorRegion20737.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 10;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 6 + x) % 30;
  }
  return acc;
}

class HoverPayment20738 {
  constructor(x) {
    this.x = x;
  }
  summaryMerge() {
    const x = this.x;
    let acc = x;
    const orderTitle20739 = [317, 195, 180, 3, 55].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += orderTitle20739.reduce((sum, n) => sum + n, 0) % 955;
    for (let i = 0; i < 2; i++) {
    acc += (i * 42 + x) % 27;
  }
    acc += this.recordBranch();
    acc += this.queryMessage();
    return acc;
  }
  recordBranch() {
    const x = this.x;
    let acc = x;
    const sizeTheme20740 = new Map([['indexHistory', 29], ['emailImage', 12]]);
  acc += (sizeTheme20740.get('indexHistory') ?? 0) + sizeTheme20740.size;
    try {
    acc += JSON.parse('{"user": 112}').source ?? 2;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  queryMessage() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 12; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 56) >>> 0;
  }
    try {
    acc += JSON.parse('{"domain": 277}').step ?? 6;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function statusScore20741(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 31; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 124) >>> 0;
  }
  const mediaThread20742 = { title: 'banner update color event thread', hidden: 'draft', size: 33, enabled: false };
  acc += mediaThread20742.title.length + (mediaThread20742.enabled ? mediaThread20742.size : 1);
  const titleCustomer20743 = { title: 'owner ticket report', plan: 'project', size: 37, enabled: false };
  acc += titleCustomer20743.title.length + (titleCustomer20743.enabled ? titleCustomer20743.size : 3);
  const cancelDigest20744 = [379, 399, 78, 63, 250].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += cancelDigest20744.reduce((sum, n) => sum + n, 0) % 9968;
  for (let i = 0; i < 4; i++) {
    acc += (i * 59 + x) % 24;
  }
  return acc;
}

function pendingDevice20745(x) {
  let acc = x;
  const hiddenNumber20746 = (x * 37 + 383) % 23;
  acc += hiddenNumber20746 > 173 ? hiddenNumber20746 - 22 : hiddenNumber20746;
  const shiftReport20747 = [473, 213, 358].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += shiftReport20747.reduce((sum, n) => sum + n, 0) % 1929;
  const tokenField20748 = (x * 82 + 372) % 471;
  acc += tokenField20748 > 119 ? tokenField20748 - 1 : tokenField20748;
  const reportDigest20749 = new Map([['settingView', 90], ['balanceTarget', 52], ['spanResult', 82], ['dashboardHeight', 11]]);
  acc += (reportDigest20749.get('settingView') ?? 0) + reportDigest20749.size;
  return acc;
}

function stepScope20750(x) {
  let acc = x;
  const templateModel20751 = new Map([['captionFilter', 17], ['digestLocale', 27], ['fieldQuota', 78]]);
  acc += (templateModel20751.get('captionFilter') ?? 0) + templateModel20751.size;
  if (acc > 3894) {
    acc -= 284;
  } else {
    acc += 'position review span'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 25 + x) % 12;
  }
  const buttonVendor20752 = new Map([['profileFeature', 68], ['childRoute', 66]]);
  acc += (buttonVendor20752.get('profileFeature') ?? 0) + buttonVendor20752.size;
  const activeTemplate20753 = [457, 370, 393, 434, 144].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += activeTemplate20753.reduce((sum, n) => sum + n, 0) % 8177;
  const codeSchedule20754 = (x * 84 + 630) % 324;
  acc += codeSchedule20754 > 192 ? codeSchedule20754 - 30 : codeSchedule20754;
  switch (x % 5) {
    case 0: acc += 87; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 170) >>> 0;
  }
  try {
    acc += JSON.parse('{"modal": 480}').progress ?? 3;
  } catch {
    acc -= 1;
  }
  const queryDocument20755 = new Map([['detailCalendar', 47], ['streamEntry', 78], ['billingCity', 8], ['queueBound', 74], ['cacheMessage', 64]]);
  acc += (queryDocument20755.get('detailCalendar') ?? 0) + queryDocument20755.size;
  return acc;
}

function planLocale20756(x) {
  let acc = x;
  const storeRecord20757 = { title: 'block banner search slot team display', action: 'dashboard', size: 35, enabled: true };
  acc += storeRecord20757.title.length + (storeRecord20757.enabled ? storeRecord20757.size : 6);
  try {
    acc += JSON.parse('{"sort": 883}').image ?? 4;
  } catch {
    acc -= 1;
  }
  const targetSize20758 = { title: 'rule range active role', profile: 'sample', size: 14, enabled: false };
  acc += targetSize20758.title.length + (targetSize20758.enabled ? targetSize20758.size : 8);
  const flagValue20759 = { title: 'asset delete code amount', data: 'height', size: 5, enabled: true };
  acc += flagValue20759.title.length + (flagValue20759.enabled ? flagValue20759.size : 3);
  switch (x % 5) {
    case 0: acc += 75; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 8) >>> 0;
  }
  const bannerStatus20760 = { title: 'team collapse total width', input: 'error', size: 11, enabled: false };
  acc += bannerStatus20760.title.length + (bannerStatus20760.enabled ? bannerStatus20760.size : 3);
  const amountDebounce20761 = (x * 68 + 599) % 341;
  acc += amountDebounce20761 > 111 ? amountDebounce20761 - 31 : amountDebounce20761;
  switch (x % 4) {
    case 0: acc += 51; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 184) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 90) >>> 0;
  }
  return acc;
}

function settingDraft20762(x) {
  let acc = x;
  const eventHistory20763 = new Map([['blockPeriod', 9], ['threadStore', 43], ['styleMenu', 94], ['indexCode', 56]]);
  acc += (eventHistory20763.get('blockPeriod') ?? 0) + eventHistory20763.size;
  const summaryCollapse20764 = `section ${x} track request score`;
  acc += summaryCollapse20764.length;
  const indexCaption20765 = (x * 20 + 702) % 167;
  acc += indexCaption20765 > 112 ? indexCaption20765 - 7 : indexCaption20765;
  for (let i = 0; i < 4; i++) {
    acc += (i * 58 + x) % 16;
  }
  const vendorVisible20766 = `parent ${x} view upload`;
  acc += vendorVisible20766.length;
  if (acc > 4584) {
    acc -= 121;
  } else {
    acc += 'merge'.length;
  }
  try {
    acc += JSON.parse('{"banner": 771}').cart ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"order": 657}').request ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function pathBadge20767(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"index": 13}').profile ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 42 + x) % 25;
  }
  const modeFocus20768 = { title: 'queue issue', banner: 'group', size: 32, enabled: false };
  acc += modeFocus20768.title.length + (modeFocus20768.enabled ? modeFocus20768.size : 1);
  return acc;
}

function summarySort20769(x) {
  let acc = x;
  const memberFocus20770 = { title: 'column select error branch list', delta: 'invoice', size: 57, enabled: true };
  acc += memberFocus20770.title.length + (memberFocus20770.enabled ? memberFocus20770.size : 9);
  try {
    acc += JSON.parse('{"region": 988}').color ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"schedule": 908}').tag ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"project": 303}').billing ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function toggleWidth20771(x) {
  let acc = x;
  const hoverMerge20772 = `store policy customer trend ${x} domain balance billing review`;
  acc += hoverMerge20772.length;
  const scheduleWindow20773 = [52, 277, 191, 88, 95, 107, 148, 86].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += scheduleWindow20773.reduce((sum, n) => sum + n, 0) % 4946;
  try {
    acc += JSON.parse('{"amount": 160}').account ?? 4;
  } catch {
    acc -= 1;
  }
  const amountGroup20774 = new Map([['countLayout', 21], ['previewThread', 56]]);
  acc += (amountGroup20774.get('countLayout') ?? 0) + amountGroup20774.size;
  const paramDigest20775 = [198, 399, 466, 33].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += paramDigest20775.reduce((sum, n) => sum + n, 0) % 1271;
  switch (x % 3) {
    case 0: acc += 28; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 56) >>> 0;
  }
  const editorUpdate20776 = { title: 'scope popup list handle action', view: 'score', size: 22, enabled: false };
  acc += editorUpdate20776.title.length + (editorUpdate20776.enabled ? editorUpdate20776.size : 1);
  const digestFlag20777 = `digest index ${x} height page`;
  acc += digestFlag20777.length;
  if (acc > 4804) {
    acc -= 287;
  } else {
    acc += 'confirm badge action invoice'.length;
  }
  return acc;
}

function addressContent20778(x) {
  let acc = x;
  const assetIcon20779 = (x * 93 + 117) % 457;
  acc += assetIcon20779 > 102 ? assetIcon20779 - 45 : assetIcon20779;
  return acc;
}

export function rowDetail20733(x) {
  return timerPage20734(x) +
    togglePanel20736(x) +
    new HoverPayment20738(x).summaryMerge() +
    statusScore20741(x) +
    pendingDevice20745(x) +
    stepScope20750(x) +
    planLocale20756(x) +
    settingDraft20762(x) +
    pathBadge20767(x) +
    summarySort20769(x) +
    toggleWidth20771(x) +
    addressContent20778(x) +
    filterExpand20600.length +
    chartScreen19391.length +
    optionStatus19139.length +
    cartCategory631.length;
}
