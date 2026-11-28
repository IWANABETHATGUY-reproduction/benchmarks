import { fileIndex14881 } from './part2.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { ownerError14373 } from '../../features/area5/m27.js';
import { deleteField1779 } from '../../common/1/m83.js';

function entryField14889(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"invoice": 343}').editor ?? 5;
  } catch {
    acc -= 1;
  }
  const historyStep14890 = [500, 98, 62, 92, 440, 185, 198].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += historyStep14890.reduce((sum, n) => sum + n, 0) % 4725;
  if (acc > 3950) {
    acc -= 329;
  } else {
    acc += 'token column height option'.length;
  }
  const labelReview14891 = `result format hidden primary ${x} option`;
  acc += labelReview14891.length;
  const cityBadge14892 = new Map([['borderDate', 47], ['dataSession', 73]]);
  acc += (cityBadge14892.get('borderDate') ?? 0) + cityBadge14892.size;
  switch (x % 5) {
    case 0: acc += 59; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 41) >>> 0;
  }
  const queryRule14893 = (x * 77 + 907) % 399;
  acc += queryRule14893 > 126 ? queryRule14893 - 38 : queryRule14893;
  const tabProject14894 = `trend balance bound config ${x} sheet input`;
  acc += tabProject14894.length;
  return acc;
}

class PickerSetting14895 {
  constructor(x) {
    this.x = x;
  }
  cellBalance() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"pixel": 762}').region ?? 2;
  } catch {
    acc -= 1;
  }
    const totalQuota14896 = [464, 371, 345, 382].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += totalQuota14896.reduce((sum, n) => sum + n, 0) % 671;
    const itemNumber14897 = [163, 478, 476, 336, 173, 62, 144, 360].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += itemNumber14897.reduce((sum, n) => sum + n, 0) % 6738;
    const modeSupport14898 = new Map([['inputRange', 69], ['noticeDebounce', 34]]);
  acc += (modeSupport14898.get('inputRange') ?? 0) + modeSupport14898.size;
    for (let i = 0; i < 3; i++) {
    acc += (i * 13 + x) % 26;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 75 + x) % 26;
  }
    const boundCard14899 = `notice ${x} report lookup config folder item`;
  acc += boundCard14899.length;
    return acc;
  }
}

function exportReview14900(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 58; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 224) >>> 0;
  }
  const modalRequest14901 = { title: 'banner display', position: 'month', size: 54, enabled: true };
  acc += modalRequest14901.title.length + (modalRequest14901.enabled ? modalRequest14901.size : 6);
  const dashboardDelete14902 = [248, 387, 3].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += dashboardDelete14902.reduce((sum, n) => sum + n, 0) % 5177;
  const valueResult14903 = (x * 33 + 271) % 346;
  acc += valueResult14903 > 69 ? valueResult14903 - 50 : valueResult14903;
  switch (x % 3) {
    case 0: acc += 8; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 246) >>> 0;
  }
  if (acc > 434) {
    acc -= 665;
  } else {
    acc += 'file series series billing'.length;
  }
  const queryAccount14904 = `field update panel ${x} config sheet plan value thread`;
  acc += queryAccount14904.length;
  const featureRule14905 = (x * 80 + 307) % 418;
  acc += featureRule14905 > 61 ? featureRule14905 - 34 : featureRule14905;
  return acc;
}

function planRow14906(x) {
  let acc = x;
  const stepLayout14907 = `sheet ${x} error month region`;
  acc += stepLayout14907.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 16 + x) % 11;
  }
  const historyNumber14908 = `request thread timer invoice ${x} city cart`;
  acc += historyNumber14908.length;
  const queryLabel14909 = (x * 51 + 353) % 209;
  acc += queryLabel14909 > 29 ? queryLabel14909 - 14 : queryLabel14909;
  const regionVisible14910 = new Map([['memberPending', 53], ['targetField', 1], ['sizeCategory', 14], ['anchorConfig', 90], ['pickerHandle', 34]]);
  acc += (regionVisible14910.get('memberPending') ?? 0) + regionVisible14910.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 13 + x) % 19;
  }
  return acc;
}

function draftPeriod14911(x) {
  let acc = x;
  const formatEmail14912 = new Map([['amountOption', 32], ['recordTrend', 4]]);
  acc += (formatEmail14912.get('amountOption') ?? 0) + formatEmail14912.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 16;
  }
  const pointRecord14913 = (x * 34 + 621) % 18;
  acc += pointRecord14913 > 33 ? pointRecord14913 - 10 : pointRecord14913;
  switch (x % 3) {
    case 0: acc += 36; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 15) >>> 0;
  }
  return acc;
}

export function assetHistory14888(x) {
  return entryField14889(x) +
    new PickerSetting14895(x).cellBalance() +
    exportReview14900(x) +
    planRow14906(x) +
    draftPeriod14911(x) +
    fileIndex14881.length +
    sizeTeam14006.length +
    toggleStep14000.length +
    ownerError14373.length +
    deleteField1779.length;
}
