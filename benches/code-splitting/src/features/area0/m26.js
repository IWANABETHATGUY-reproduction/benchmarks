import { merge as loMerge } from 'lodash-es';
import { contentHidden167 } from '../../core/m11.js';

function valueBlock5791(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"tooltip": 403}').dashboard ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 70; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 69) >>> 0;
  }
  try {
    acc += JSON.parse('{"screen": 958}').model ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 23;
  }
  return acc;
}

function commentBuffer5792(x) {
  let acc = x;
  const slotHandle5793 = { title: 'child bound visible toggle config banner', email: 'step', size: 48, enabled: true };
  acc += slotHandle5793.title.length + (slotHandle5793.enabled ? slotHandle5793.size : 7);
  const batchReport5794 = [235, 207, 284, 263].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += batchReport5794.reduce((sum, n) => sum + n, 0) % 890;
  const settingInvoice5795 = (x * 15 + 656) % 478;
  acc += settingInvoice5795 > 132 ? settingInvoice5795 - 1 : settingInvoice5795;
  const collapsePending5796 = [228, 379, 257].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += collapsePending5796.reduce((sum, n) => sum + n, 0) % 8395;
  const historyReport5797 = { title: 'modal banner item', index: 'digest', size: 15, enabled: false };
  acc += historyReport5797.title.length + (historyReport5797.enabled ? historyReport5797.size : 8);
  const billingSearch5798 = `title ticket update check schedule ${x} limit owner filter content`;
  acc += billingSearch5798.length;
  try {
    acc += JSON.parse('{"apply": 373}').account ?? 7;
  } catch {
    acc -= 1;
  }
  const listCancel5799 = `update header user ${x} share pending`;
  acc += listCancel5799.length;
  return acc;
}

function pendingContent5800(x) {
  let acc = x;
  const deleteSetting5801 = new Map([['channelDebounce', 34], ['userSelect', 52]]);
  acc += (deleteSetting5801.get('channelDebounce') ?? 0) + deleteSetting5801.size;
  const boundDelete5802 = (x * 62 + 664) % 103;
  acc += boundDelete5802 > 99 ? boundDelete5802 - 21 : boundDelete5802;
  const anchorHistory5803 = { title: 'content project preview pixel', comment: 'cursor', size: 50, enabled: false };
  acc += anchorHistory5803.title.length + (anchorHistory5803.enabled ? anchorHistory5803.size : 4);
  const projectBanner5804 = `region result task owner ${x} chart cluster detail collapse sample`;
  acc += projectBanner5804.length;
  try {
    acc += JSON.parse('{"row": 112}').balance ?? 9;
  } catch {
    acc -= 1;
  }
  const applyDocument5805 = [399, 172, 258, 377, 11].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += applyDocument5805.reduce((sum, n) => sum + n, 0) % 9344;
  if (acc > 1681) {
    acc -= 495;
  } else {
    acc += 'source'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 25 + x) % 23;
  }
  try {
    acc += JSON.parse('{"tag": 378}').border ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function rangeBranch5806(x) {
  let acc = x;
  const cityDialog5807 = [134, 464, 216, 476].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += cityDialog5807.reduce((sum, n) => sum + n, 0) % 4837;
  for (let i = 0; i < 3; i++) {
    acc += (i * 9 + x) % 22;
  }
  if (acc > 4258) {
    acc -= 746;
  } else {
    acc += 'detail'.length;
  }
  if (acc > 783) {
    acc -= 343;
  } else {
    acc += 'cell address account'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 12;
  }
  return acc;
}

function balanceSchedule5808(x) {
  let acc = x;
  const collapseTimer5809 = (x * 13 + 714) % 298;
  acc += collapseTimer5809 > 126 ? collapseTimer5809 - 40 : collapseTimer5809;
  if (acc > 2354) {
    acc -= 589;
  } else {
    acc += 'layout'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 70 + x) % 26;
  }
  try {
    acc += JSON.parse('{"bound": 608}').expand ?? 4;
  } catch {
    acc -= 1;
  }
  const settingChild5810 = `comment ${x} history`;
  acc += settingChild5810.length;
  if (acc > 3969) {
    acc -= 386;
  } else {
    acc += 'series point result'.length;
  }
  const paddingPending5811 = (x * 22 + 934) % 93;
  acc += paddingPending5811 > 165 ? paddingPending5811 - 27 : paddingPending5811;
  return acc;
}

export function filterPending5790(x) {
  return valueBlock5791(x) +
    commentBuffer5792(x) +
    pendingContent5800(x) +
    rangeBranch5806(x) +
    balanceSchedule5808(x) +
    loMerge.length +
    contentHidden167.length;
}
