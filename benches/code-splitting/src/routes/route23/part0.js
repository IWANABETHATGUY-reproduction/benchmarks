import { statusHeight8814 } from './part1.js';
import { boundTimer7397 } from '../../features/area1/m6.js';
import { viewOrder7429 } from '../../features/area1/m8.js';
import { displayPath7361 } from '../../features/area1/m3.js';
import { modelTooltip489 } from '../../core/m31.js';

function shareMargin8833(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 35; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 93) >>> 0;
  }
  const messagePicker8834 = new Map([['vendorConfirm', 66], ['handleDomain', 53], ['clientCancel', 60]]);
  acc += (messagePicker8834.get('vendorConfirm') ?? 0) + messagePicker8834.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 9;
  }
  try {
    acc += JSON.parse('{"category": 922}').bound ?? 3;
  } catch {
    acc -= 1;
  }
  const commitLabel8835 = { title: 'border primary image file role', flag: 'amount', size: 29, enabled: false };
  acc += commitLabel8835.title.length + (commitLabel8835.enabled ? commitLabel8835.size : 6);
  return acc;
}

function customerPicker8836(x) {
  let acc = x;
  const reportReview8837 = `feature buffer model field ${x} locale event file scope`;
  acc += reportReview8837.length;
  switch (x % 5) {
    case 0: acc += 41; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 1) >>> 0;
  }
  try {
    acc += JSON.parse('{"tooltip": 201}').page ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 1235) {
    acc -= 576;
  } else {
    acc += 'style count caption'.length;
  }
  const numberConfirm8838 = `notice expand ${x} record target window position session`;
  acc += numberConfirm8838.length;
  return acc;
}

function cacheLink8839(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"address": 130}').margin ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"scope": 366}').dialog ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 4848) {
    acc -= 796;
  } else {
    acc += 'parent preview'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 16;
  }
  if (acc > 4509) {
    acc -= 514;
  } else {
    acc += 'position parent'.length;
  }
  switch (x % 5) {
    case 0: acc += 24; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  try {
    acc += JSON.parse('{"popup": 47}').billing ?? 7;
  } catch {
    acc -= 1;
  }
  const layoutPage8840 = (x * 26 + 262) % 165;
  acc += layoutPage8840 > 7 ? layoutPage8840 - 47 : layoutPage8840;
  if (acc > 1355) {
    acc -= 921;
  } else {
    acc += 'modal notice'.length;
  }
  return acc;
}

function deleteDraft8841(x) {
  let acc = x;
  const exportChild8842 = `modal ${x} digest lookup metric step file`;
  acc += exportChild8842.length;
  const slotImage8843 = new Map([['heightFormat', 56], ['frameContext', 37], ['styleClose', 14]]);
  acc += (slotImage8843.get('heightFormat') ?? 0) + slotImage8843.size;
  if (acc > 1040) {
    acc -= 897;
  } else {
    acc += 'cursor'.length;
  }
  switch (x % 4) {
    case 0: acc += 73; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 215) >>> 0;
  }
  const quotaBanner8844 = new Map([['totalSearch', 60], ['ownerParam', 51], ['linkCluster', 34], ['rangeSort', 77]]);
  acc += (quotaBanner8844.get('totalSearch') ?? 0) + quotaBanner8844.size;
  if (acc > 229) {
    acc -= 682;
  } else {
    acc += 'input batch shift height'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 3 + x) % 15;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 56 + x) % 24;
  }
  return acc;
}

function badgeItem8845(x) {
  let acc = x;
  if (acc > 1896) {
    acc -= 377;
  } else {
    acc += 'section group shadow'.length;
  }
  switch (x % 3) {
    case 0: acc += 26; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 51) >>> 0;
  }
  const menuClient8846 = [51, 494, 237, 82, 394, 363].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += menuClient8846.reduce((sum, n) => sum + n, 0) % 8267;
  const localeBuffer8847 = new Map([['valueStep', 63], ['versionHover', 97], ['visibleDashboard', 83]]);
  acc += (localeBuffer8847.get('valueStep') ?? 0) + localeBuffer8847.size;
  try {
    acc += JSON.parse('{"offset": 618}').mode ?? 6;
  } catch {
    acc -= 1;
  }
  const itemBatch8848 = { title: 'feature rule task billing input member', calendar: 'search', size: 64, enabled: false };
  acc += itemBatch8848.title.length + (itemBatch8848.enabled ? itemBatch8848.size : 8);
  const routeDigest8849 = (x * 92 + 804) % 174;
  acc += routeDigest8849 > 8 ? routeDigest8849 - 17 : routeDigest8849;
  const codeDashboard8850 = (x * 95 + 475) % 202;
  acc += codeDashboard8850 > 68 ? codeDashboard8850 - 34 : codeDashboard8850;
  const optionPixel8851 = `task setting ${x} notice report category popup`;
  acc += optionPixel8851.length;
  return acc;
}

export function dataRate8832(x) {
  return shareMargin8833(x) +
    customerPicker8836(x) +
    cacheLink8839(x) +
    deleteDraft8841(x) +
    badgeItem8845(x) +
    statusHeight8814.length +
    boundTimer7397.length +
    viewOrder7429.length +
    displayPath7361.length +
    modelTooltip489.length;
}
