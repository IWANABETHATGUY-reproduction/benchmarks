import { pointRow22427 } from './part1.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';
import { statusLabel21277 } from '../../features/area9/m2.js';

function priceZone22433(x) {
  let acc = x;
  const issueOwner22434 = { title: 'route limit domain caption header feature', sheet: 'shadow', size: 32, enabled: false };
  acc += issueOwner22434.title.length + (issueOwner22434.enabled ? issueOwner22434.size : 3);
  const valueCart22435 = (x * 26 + 240) % 334;
  acc += valueCart22435 > 136 ? valueCart22435 - 34 : valueCart22435;
  for (let i = 0; i < 2; i++) {
    acc += (i * 23 + x) % 9;
  }
  const accountNumber22436 = `session index source ${x} target icon sort`;
  acc += accountNumber22436.length;
  const selectSection22437 = `tab ${x} badge category customer merge stream`;
  acc += selectSection22437.length;
  const previewRegion22438 = new Map([['heightRate', 10], ['inputTable', 61]]);
  acc += (previewRegion22438.get('heightRate') ?? 0) + previewRegion22438.size;
  switch (x % 5) {
    case 0: acc += 6; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  try {
    acc += JSON.parse('{"image": 915}').child ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function spanFooter22439(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 28 + x) % 11;
  }
  if (acc > 3403) {
    acc -= 468;
  } else {
    acc += 'calendar entry action child'.length;
  }
  const planTask22440 = `search row comment ${x} branch header`;
  acc += planTask22440.length;
  return acc;
}

function headerReport22441(x) {
  let acc = x;
  const childSpan22442 = (x * 10 + 468) % 120;
  acc += childSpan22442 > 188 ? childSpan22442 - 6 : childSpan22442;
  try {
    acc += JSON.parse('{"toggle": 35}').item ?? 7;
  } catch {
    acc -= 1;
  }
  const progressPadding22443 = { title: 'merge offset', rule: 'report', size: 56, enabled: true };
  acc += progressPadding22443.title.length + (progressPadding22443.enabled ? progressPadding22443.size : 8);
  return acc;
}

function cursorChild22444(x) {
  let acc = x;
  const deltaAnchor22445 = (x * 85 + 341) % 104;
  acc += deltaAnchor22445 > 38 ? deltaAnchor22445 - 23 : deltaAnchor22445;
  const localeInvoice22446 = { title: 'shadow close message', slot: 'client', size: 54, enabled: true };
  acc += localeInvoice22446.title.length + (localeInvoice22446.enabled ? localeInvoice22446.size : 1);
  const inputUser22447 = (x * 39 + 244) % 79;
  acc += inputUser22447 > 94 ? inputUser22447 - 13 : inputUser22447;
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 15;
  }
  switch (x % 3) {
    case 0: acc += 36; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 204) >>> 0;
  }
  return acc;
}

export function indexQuota22432(x) {
  return priceZone22433(x) +
    spanFooter22439(x) +
    headerReport22441(x) +
    cursorChild22444(x) +
    pointRow22427.length +
    categoryHeight21263.length +
    statusLabel21277.length;
}
