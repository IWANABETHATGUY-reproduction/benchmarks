import { shiftError6689 } from './part4.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { mergeSeries5433 } from '../../features/area0/m6.js';

function cancelEditor6715(x) {
  let acc = x;
  const listUpdate6716 = new Map([['zoneDashboard', 6], ['cancelDomain', 84], ['blockMargin', 1], ['contactDate', 6], ['blockPopup', 67]]);
  acc += (listUpdate6716.get('zoneDashboard') ?? 0) + listUpdate6716.size;
  if (acc > 348) {
    acc -= 193;
  } else {
    acc += 'team category'.length;
  }
  switch (x % 4) {
    case 0: acc += 32; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 20;
  }
  const summaryError6717 = new Map([['itemCity', 33], ['checkCancel', 52]]);
  acc += (summaryError6717.get('itemCity') ?? 0) + summaryError6717.size;
  try {
    acc += JSON.parse('{"address": 52}').message ?? 5;
  } catch {
    acc -= 1;
  }
  const togglePeriod6718 = [11, 140, 373, 249, 41, 387].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += togglePeriod6718.reduce((sum, n) => sum + n, 0) % 8143;
  const bannerCache6719 = [163, 240, 380, 30, 300, 336].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += bannerCache6719.reduce((sum, n) => sum + n, 0) % 8544;
  const cardClose6720 = (x * 53 + 506) % 213;
  acc += cardClose6720 > 43 ? cardClose6720 - 46 : cardClose6720;
  return acc;
}

function windowProfile6721(x) {
  let acc = x;
  const errorDialog6722 = [389, 394, 152, 155, 130].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += errorDialog6722.reduce((sum, n) => sum + n, 0) % 9044;
  const codeColumn6723 = (x * 33 + 369) % 374;
  acc += codeColumn6723 > 52 ? codeColumn6723 - 14 : codeColumn6723;
  if (acc > 1869) {
    acc -= 159;
  } else {
    acc += 'status invoice notice editor'.length;
  }
  const iconAsset6724 = `dialog asset locale focus ${x} buffer token position series locale`;
  acc += iconAsset6724.length;
  const billingMessage6725 = [237, 250, 306, 7, 19].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += billingMessage6725.reduce((sum, n) => sum + n, 0) % 9605;
  const contactConfirm6726 = `request drawer width select status ${x} view`;
  acc += contactConfirm6726.length;
  const trackField6727 = `context series badge scale ${x} trend session color sample hidden`;
  acc += trackField6727.length;
  const positionValue6728 = `device support ${x} workspace amount count model hidden`;
  acc += positionValue6728.length;
  try {
    acc += JSON.parse('{"billing": 130}').period ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function childBlock6729(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"panel": 529}').column ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 66 + x) % 23;
  }
  const rateSlot6730 = [112, 121, 186, 126, 296, 187, 323, 252].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += rateSlot6730.reduce((sum, n) => sum + n, 0) % 6887;
  try {
    acc += JSON.parse('{"quota": 574}').format ?? 2;
  } catch {
    acc -= 1;
  }
  const categoryPrimary6731 = new Map([['expandPreview', 58], ['dashboardSample', 34], ['imageTheme', 63], ['ruleDigest', 57], ['monthAccount', 77]]);
  acc += (categoryPrimary6731.get('expandPreview') ?? 0) + categoryPrimary6731.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 16;
  }
  const seriesVendor6732 = [191, 303, 178, 40, 491, 483].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += seriesVendor6732.reduce((sum, n) => sum + n, 0) % 9155;
  return acc;
}

export function cellPopup6714(x) {
  return cancelEditor6715(x) +
    windowProfile6721(x) +
    childBlock6729(x) +
    shiftError6689.length +
    featureHistory5386.length +
    mergeSeries5433.length;
}
