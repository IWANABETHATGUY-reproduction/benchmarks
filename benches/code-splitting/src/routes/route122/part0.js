import { resultStore23693 } from './part1.js';
import { chartDigest23039 } from '../../features/area10/m15.js';
import { uploadPayment22836 } from '../../features/area10/m1.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { labelSize23123 } from '../../features/area10/m19.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function expandMetric23705(x) {
  let acc = x;
  const primaryCommit23706 = (x * 90 + 772) % 114;
  acc += primaryCommit23706 > 81 ? primaryCommit23706 - 29 : primaryCommit23706;
  const toggleEvent23707 = { title: 'list task pending filter cancel date', visible: 'row', size: 8, enabled: true };
  acc += toggleEvent23707.title.length + (toggleEvent23707.enabled ? toggleEvent23707.size : 6);
  const ownerDashboard23708 = new Map([['lookupDocument', 8], ['widthAccount', 80], ['loaderSupport', 91], ['displayDelta', 77], ['versionLimit', 72]]);
  acc += (ownerDashboard23708.get('lookupDocument') ?? 0) + ownerDashboard23708.size;
  const formatCaption23709 = (x * 16 + 282) % 196;
  acc += formatCaption23709 > 20 ? formatCaption23709 - 22 : formatCaption23709;
  const supportMargin23710 = (x * 95 + 647) % 398;
  acc += supportMargin23710 > 122 ? supportMargin23710 - 12 : supportMargin23710;
  const memberMargin23711 = `address ${x} toggle contact calendar price`;
  acc += memberMargin23711.length;
  return acc;
}

function roleClient23712(x) {
  let acc = x;
  const eventCalendar23713 = new Map([['sampleShift', 66], ['slotBatch', 10]]);
  acc += (eventCalendar23713.get('sampleShift') ?? 0) + eventCalendar23713.size;
  const featureSlot23714 = { title: 'member group range document offset media', error: 'amount', size: 44, enabled: true };
  acc += featureSlot23714.title.length + (featureSlot23714.enabled ? featureSlot23714.size : 9);
  const filterColumn23715 = new Map([['visiblePrimary', 98], ['queueVisible', 63], ['titleData', 65], ['spanWorkspace', 96]]);
  acc += (filterColumn23715.get('visiblePrimary') ?? 0) + filterColumn23715.size;
  const documentPath23716 = { title: 'height delta series', vendor: 'editor', size: 64, enabled: true };
  acc += documentPath23716.title.length + (documentPath23716.enabled ? documentPath23716.size : 4);
  switch (x % 5) {
    case 0: acc += 19; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 47) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 73 + x) % 8;
  }
  switch (x % 4) {
    case 0: acc += 36; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 4) >>> 0;
  }
  try {
    acc += JSON.parse('{"view": 558}').feature ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function pricePixel23717(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 19; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 18 + x) % 12;
  }
  try {
    acc += JSON.parse('{"workspace": 611}').cart ?? 4;
  } catch {
    acc -= 1;
  }
  const summaryStore23718 = { title: 'task anchor store email title draft', expand: 'close', size: 32, enabled: false };
  acc += summaryStore23718.title.length + (summaryStore23718.enabled ? summaryStore23718.size : 3);
  switch (x % 5) {
    case 0: acc += 27; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 78) >>> 0;
  }
  const sampleOwner23719 = new Map([['scopePayment', 74], ['stepChart', 37], ['groupCategory', 49]]);
  acc += (sampleOwner23719.get('scopePayment') ?? 0) + sampleOwner23719.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 60 + x) % 23;
  }
  switch (x % 3) {
    case 0: acc += 68; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  return acc;
}

export function actionSize23704(x) {
  return expandMetric23705(x) +
    roleClient23712(x) +
    pricePixel23717(x) +
    resultStore23693.length +
    chartDigest23039.length +
    uploadPayment22836.length +
    auditAccount22811.length +
    labelSize23123.length +
    screenAnchor645.length;
}
