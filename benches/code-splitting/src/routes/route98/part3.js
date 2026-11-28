import { settingBlock19993 } from './part4.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { policyDebounce19669 } from '../../features/area8/m30.js';
import { valueAmount19332 } from '../../features/area8/m13.js';
import { confirmImage1448 } from '../../common/1/m60.js';

function shareMode20082(x) {
  let acc = x;
  const noticePicker20083 = { title: 'vendor result', window: 'branch', size: 54, enabled: false };
  acc += noticePicker20083.title.length + (noticePicker20083.enabled ? noticePicker20083.size : 2);
  const shadowRate20084 = { title: 'event table', cache: 'sort', size: 36, enabled: true };
  acc += shadowRate20084.title.length + (shadowRate20084.enabled ? shadowRate20084.size : 6);
  const dialogRange20085 = { title: 'period target setting title screen customer', customer: 'price', size: 43, enabled: true };
  acc += dialogRange20085.title.length + (dialogRange20085.enabled ? dialogRange20085.size : 2);
  const boundCell20086 = (x * 55 + 831) % 207;
  acc += boundCell20086 > 106 ? boundCell20086 - 11 : boundCell20086;
  const historyRole20087 = [255, 375, 474, 54, 103].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += historyRole20087.reduce((sum, n) => sum + n, 0) % 7788;
  return acc;
}

function progressBuffer20088(x) {
  let acc = x;
  const handlePanel20089 = { title: 'header team close team select handle', plan: 'style', size: 50, enabled: true };
  acc += handlePanel20089.title.length + (handlePanel20089.enabled ? handlePanel20089.size : 9);
  const paramEditor20090 = (x * 38 + 999) % 424;
  acc += paramEditor20090 > 121 ? paramEditor20090 - 43 : paramEditor20090;
  if (acc > 1251) {
    acc -= 502;
  } else {
    acc += 'workspace config setting chart'.length;
  }
  if (acc > 109) {
    acc -= 750;
  } else {
    acc += 'frame span'.length;
  }
  const heightContext20091 = { title: 'param select sort', task: 'template', size: 13, enabled: false };
  acc += heightContext20091.title.length + (heightContext20091.enabled ? heightContext20091.size : 1);
  switch (x % 5) {
    case 0: acc += 22; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  if (acc > 2251) {
    acc -= 85;
  } else {
    acc += 'cell view'.length;
  }
  try {
    acc += JSON.parse('{"window": 893}').label ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function cacheReview20092(x) {
  let acc = x;
  if (acc > 1696) {
    acc -= 570;
  } else {
    acc += 'item'.length;
  }
  const regionToggle20093 = (x * 23 + 587) % 363;
  acc += regionToggle20093 > 69 ? regionToggle20093 - 21 : regionToggle20093;
  return acc;
}

export function applyToken20081(x) {
  return shareMode20082(x) +
    progressBuffer20088(x) +
    cacheReview20092(x) +
    settingBlock19993.length +
    optionStatus19139.length +
    displayThread19180.length +
    policyDebounce19669.length +
    valueAmount19332.length +
    confirmImage1448.length;
}
