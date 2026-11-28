import { paymentIcon7330 } from '../../features/area1/m0.js';
import { badgeClose7448 } from '../../features/area1/m9.js';
import { cartCategory631 } from '../../common/0/m0.js';

function entryConfig8139(x) {
  let acc = x;
  const planList8140 = `version amount ${x} shadow model focus debounce column`;
  acc += planList8140.length;
  const cardLocale8141 = { title: 'member share team member chart', quota: 'header', size: 61, enabled: false };
  acc += cardLocale8141.title.length + (cardLocale8141.enabled ? cardLocale8141.size : 3);
  const formatColumn8142 = `entry total filter ${x} list button`;
  acc += formatColumn8142.length;
  return acc;
}

function numberBanner8143(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 75; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 113) >>> 0;
  }
  const memberLoader8144 = { title: 'ticket email cursor', commit: 'border', size: 32, enabled: false };
  acc += memberLoader8144.title.length + (memberLoader8144.enabled ? memberLoader8144.size : 7);
  const applyList8145 = `file filter ${x} model digest`;
  acc += applyList8145.length;
  switch (x % 5) {
    case 0: acc += 21; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 179) >>> 0;
  }
  try {
    acc += JSON.parse('{"customer": 926}').document ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"field": 147}').debounce ?? 9;
  } catch {
    acc -= 1;
  }
  const titleTag8146 = (x * 92 + 924) % 363;
  acc += titleTag8146 > 192 ? titleTag8146 - 9 : titleTag8146;
  const scaleAnchor8147 = { title: 'cell address', event: 'drawer', size: 26, enabled: false };
  acc += scaleAnchor8147.title.length + (scaleAnchor8147.enabled ? scaleAnchor8147.size : 6);
  if (acc > 4770) {
    acc -= 874;
  } else {
    acc += 'period'.length;
  }
  return acc;
}

function actionAmount8148(x) {
  let acc = x;
  if (acc > 3641) {
    acc -= 810;
  } else {
    acc += 'email policy'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 4 + x) % 16;
  }
  try {
    acc += JSON.parse('{"color": 878}').sheet ?? 9;
  } catch {
    acc -= 1;
  }
  const valueVendor8149 = [375, 194, 101, 266, 220, 183, 314].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += valueVendor8149.reduce((sum, n) => sum + n, 0) % 2177;
  switch (x % 4) {
    case 0: acc += 11; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 102) >>> 0;
  }
  return acc;
}

export function itemIssue8138(x) {
  return entryConfig8139(x) +
    numberBanner8143(x) +
    actionAmount8148(x) +
    paymentIcon7330.length +
    badgeClose7448.length +
    cartCategory631.length;
}
