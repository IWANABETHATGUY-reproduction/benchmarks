import { badgeCart7987 } from './part3.js';
import { windowStore7340 } from '../../features/area1/m1.js';
import { itemEntry7949 } from '../../features/area1/m36.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { flagHeader1165 } from '../../common/0/m40.js';

function pointCommit8022(x) {
  let acc = x;
  const contentExpand8023 = `delete ${x} session`;
  acc += contentExpand8023.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 36 + x) % 12;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 50 + x) % 13;
  }
  return acc;
}

function themeUser8024(x) {
  let acc = x;
  const mergeSpan8025 = `shadow ${x} role total`;
  acc += mergeSpan8025.length;
  if (acc > 112) {
    acc -= 514;
  } else {
    acc += 'tooltip close confirm marker'.length;
  }
  const requestBatch8026 = `share scope collapse ${x} account list team expand`;
  acc += requestBatch8026.length;
  const settingShadow8027 = new Map([['issuePadding', 48], ['sampleApply', 91]]);
  acc += (settingShadow8027.get('issuePadding') ?? 0) + settingShadow8027.size;
  const captionPeriod8028 = [384, 161, 349].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += captionPeriod8028.reduce((sum, n) => sum + n, 0) % 1617;
  return acc;
}

function visibleExpand8029(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 17 + x) % 24;
  }
  const panelPreview8030 = `folder route ${x} period popup vendor pixel confirm`;
  acc += panelPreview8030.length;
  const entryPrice8031 = new Map([['expandCancel', 20], ['dateMode', 13], ['pathQuota', 74], ['optionBound', 45]]);
  acc += (entryPrice8031.get('expandCancel') ?? 0) + entryPrice8031.size;
  const tokenButton8032 = (x * 3 + 400) % 276;
  acc += tokenButton8032 > 54 ? tokenButton8032 - 43 : tokenButton8032;
  for (let i = 0; i < 4; i++) {
    acc += (i * 35 + x) % 7;
  }
  try {
    acc += JSON.parse('{"focus": 864}').asset ?? 5;
  } catch {
    acc -= 1;
  }
  const targetPicker8033 = new Map([['rateDraft', 76], ['fieldPopup', 18]]);
  acc += (targetPicker8033.get('rateDraft') ?? 0) + targetPicker8033.size;
  const headerEmail8034 = { title: 'window link score param owner', preview: 'history', size: 50, enabled: true };
  acc += headerEmail8034.title.length + (headerEmail8034.enabled ? headerEmail8034.size : 2);
  const panelHeight8035 = [377, 445, 235].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += panelHeight8035.reduce((sum, n) => sum + n, 0) % 4148;
  return acc;
}

function parentPage8036(x) {
  let acc = x;
  const parentPicker8037 = [482, 494, 75, 147].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += parentPicker8037.reduce((sum, n) => sum + n, 0) % 2652;
  const customerVendor8038 = { title: 'team report plan total notice branch', data: 'close', size: 3, enabled: false };
  acc += customerVendor8038.title.length + (customerVendor8038.enabled ? customerVendor8038.size : 9);
  const totalDebounce8039 = (x * 47 + 817) % 406;
  acc += totalDebounce8039 > 104 ? totalDebounce8039 - 6 : totalDebounce8039;
  const parentBound8040 = { title: 'entry parent footer source', workspace: 'request', size: 5, enabled: true };
  acc += parentBound8040.title.length + (parentBound8040.enabled ? parentBound8040.size : 4);
  return acc;
}

function sourceOption8041(x) {
  let acc = x;
  const inputClient8042 = { title: 'select upload theme param margin', series: 'border', size: 38, enabled: false };
  acc += inputClient8042.title.length + (inputClient8042.enabled ? inputClient8042.size : 2);
  return acc;
}

export function mergeStep8021(x) {
  return pointCommit8022(x) +
    themeUser8024(x) +
    visibleExpand8029(x) +
    parentPage8036(x) +
    sourceOption8041(x) +
    badgeCart7987.length +
    windowStore7340.length +
    itemEntry7949.length +
    paymentIcon7330.length +
    flagHeader1165.length;
}
