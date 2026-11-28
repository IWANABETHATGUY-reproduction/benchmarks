import { taskQuota24627 } from './m0.js';
import { deviceAction238 } from '../../core/m14.js';

function windowSlot24701(x) {
  let acc = x;
  const activePosition24702 = (x * 61 + 135) % 76;
  acc += activePosition24702 > 157 ? activePosition24702 - 36 : activePosition24702;
  if (acc > 4362) {
    acc -= 351;
  } else {
    acc += 'period action media share'.length;
  }
  const uploadCard24703 = { title: 'cart detail cluster', footer: 'close', size: 23, enabled: true };
  acc += uploadCard24703.title.length + (uploadCard24703.enabled ? uploadCard24703.size : 4);
  return acc;
}

function debounceBanner24704(x) {
  let acc = x;
  const featurePeriod24705 = `layout image ${x} owner month`;
  acc += featurePeriod24705.length;
  const previewHeight24706 = { title: 'color error loader upload style collapse', upload: 'slot', size: 56, enabled: true };
  acc += previewHeight24706.title.length + (previewHeight24706.enabled ? previewHeight24706.size : 8);
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 21;
  }
  return acc;
}

function billingLocale24707(x) {
  let acc = x;
  const anchorChannel24708 = new Map([['activeMargin', 50], ['scaleAction', 17], ['userLoader', 6]]);
  acc += (anchorChannel24708.get('activeMargin') ?? 0) + anchorChannel24708.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 45 + x) % 21;
  }
  try {
    acc += JSON.parse('{"feature": 222}').width ?? 8;
  } catch {
    acc -= 1;
  }
  const editorColumn24709 = new Map([['pixelRule', 5], ['queueSource', 70]]);
  acc += (editorColumn24709.get('pixelRule') ?? 0) + editorColumn24709.size;
  return acc;
}

function monthChart24710(x) {
  let acc = x;
  const configDelta24711 = (x * 75 + 578) % 226;
  acc += configDelta24711 > 89 ? configDelta24711 - 29 : configDelta24711;
  switch (x % 4) {
    case 0: acc += 44; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 201) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 15; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 45) >>> 0;
  }
  return acc;
}

function windowCommit24712(x) {
  let acc = x;
  const paramCell24713 = { title: 'metric field offset delete', link: 'metric', size: 56, enabled: false };
  acc += paramCell24713.title.length + (paramCell24713.enabled ? paramCell24713.size : 8);
  for (let i = 0; i < 3; i++) {
    acc += (i * 73 + x) % 10;
  }
  if (acc > 117) {
    acc -= 691;
  } else {
    acc += 'drawer summary'.length;
  }
  if (acc > 3558) {
    acc -= 826;
  } else {
    acc += 'row cancel support group'.length;
  }
  if (acc > 465) {
    acc -= 616;
  } else {
    acc += 'config'.length;
  }
  try {
    acc += JSON.parse('{"date": 985}').profile ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"data": 596}').hidden ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sizeFrame24714(x) {
  let acc = x;
  if (acc > 1222) {
    acc -= 756;
  } else {
    acc += 'device menu billing'.length;
  }
  const checkTrend24715 = { title: 'month support', modal: 'role', size: 55, enabled: false };
  acc += checkTrend24715.title.length + (checkTrend24715.enabled ? checkTrend24715.size : 6);
  return acc;
}

export function cacheQuota24700(x) {
  return windowSlot24701(x) +
    debounceBanner24704(x) +
    billingLocale24707(x) +
    monthChart24710(x) +
    windowCommit24712(x) +
    sizeFrame24714(x) +
    taskQuota24627.length +
    deviceAction238.length;
}
