import { issueSheet520 } from '../../core/m33.js';

function storeOwner23149(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 60; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 167) >>> 0;
  }
  const commitMerge23150 = (x * 10 + 394) % 131;
  acc += commitMerge23150 > 191 ? commitMerge23150 - 18 : commitMerge23150;
  const positionHeader23151 = (x * 80 + 732) % 333;
  acc += positionHeader23151 > 155 ? positionHeader23151 - 26 : positionHeader23151;
  return acc;
}

function badgeUser23152(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 97; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 115) >>> 0;
  }
  try {
    acc += JSON.parse('{"customer": 237}').target ?? 4;
  } catch {
    acc -= 1;
  }
  const visibleEntry23153 = (x * 52 + 155) % 240;
  acc += visibleEntry23153 > 74 ? visibleEntry23153 - 43 : visibleEntry23153;
  const shiftTemplate23154 = (x * 23 + 609) % 334;
  acc += shiftTemplate23154 > 192 ? shiftTemplate23154 - 11 : shiftTemplate23154;
  const chartCluster23155 = `toggle message hover ${x} locale template label`;
  acc += chartCluster23155.length;
  const debounceTarget23156 = { title: 'close border toggle apply', account: 'status', size: 42, enabled: false };
  acc += debounceTarget23156.title.length + (debounceTarget23156.enabled ? debounceTarget23156.size : 8);
  switch (x % 5) {
    case 0: acc += 74; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 118) >>> 0;
  }
  const cancelNotice23157 = { title: 'lookup edge', calendar: 'style', size: 55, enabled: true };
  acc += cancelNotice23157.title.length + (cancelNotice23157.enabled ? cancelNotice23157.size : 2);
  switch (x % 3) {
    case 0: acc += 68; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 184) >>> 0;
  }
  return acc;
}

function checkSetting23158(x) {
  let acc = x;
  const sectionShare23159 = new Map([['billingDocument', 60], ['primaryHeader', 82], ['totalReview', 90], ['exportToggle', 55], ['groupOption', 40]]);
  acc += (sectionShare23159.get('billingDocument') ?? 0) + sectionShare23159.size;
  if (acc > 3465) {
    acc -= 323;
  } else {
    acc += 'style policy template'.length;
  }
  if (acc > 1776) {
    acc -= 760;
  } else {
    acc += 'loader city count sheet'.length;
  }
  if (acc > 4055) {
    acc -= 494;
  } else {
    acc += 'active order channel branch'.length;
  }
  if (acc > 1513) {
    acc -= 585;
  } else {
    acc += 'detail'.length;
  }
  try {
    acc += JSON.parse('{"drawer": 903}').owner ?? 2;
  } catch {
    acc -= 1;
  }
  const tooltipQuota23160 = { title: 'balance account tab cache limit tab', bound: 'select', size: 41, enabled: true };
  acc += tooltipQuota23160.title.length + (tooltipQuota23160.enabled ? tooltipQuota23160.size : 4);
  try {
    acc += JSON.parse('{"route": 311}').channel ?? 1;
  } catch {
    acc -= 1;
  }
  const queueLayout23161 = [81, 103, 271, 471, 128, 456, 462].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += queueLayout23161.reduce((sum, n) => sum + n, 0) % 2078;
  return acc;
}

function totalMargin23162(x) {
  let acc = x;
  const childTable23163 = (x * 49 + 908) % 194;
  acc += childTable23163 > 166 ? childTable23163 - 13 : childTable23163;
  const lookupMargin23164 = (x * 62 + 879) % 248;
  acc += lookupMargin23164 > 81 ? lookupMargin23164 - 3 : lookupMargin23164;
  for (let i = 0; i < 3; i++) {
    acc += (i * 68 + x) % 22;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 17 + x) % 24;
  }
  return acc;
}

export function ruleMarker23148(x) {
  return storeOwner23149(x) +
    badgeUser23152(x) +
    checkSetting23158(x) +
    totalMargin23162(x) +
    issueSheet520.length;
}
