import { chunk as loChunk, debounce as loDebounce } from 'lodash-es';
import { rowContext254 } from '../../core/m15.js';
import { layoutMargin119 } from '../../core/m7.js';

function listCustomer1116(x) {
  let acc = x;
  const checkFlag1117 = new Map([['issueReview', 33], ['windowLoader', 74], ['screenSection', 5], ['customerButton', 14]]);
  acc += (checkFlag1117.get('issueReview') ?? 0) + checkFlag1117.size;
  const dashboardDisplay1118 = new Map([['categoryError', 14], ['tabPolicy', 89], ['memberBlock', 43]]);
  acc += (dashboardDisplay1118.get('categoryError') ?? 0) + dashboardDisplay1118.size;
  const shiftTooltip1119 = (x * 77 + 856) % 369;
  acc += shiftTooltip1119 > 115 ? shiftTooltip1119 - 35 : shiftTooltip1119;
  if (acc > 113) {
    acc -= 272;
  } else {
    acc += 'workspace'.length;
  }
  const progressQueue1120 = `price ${x} store invoice`;
  acc += progressQueue1120.length;
  return acc;
}

function bannerCancel1121(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 24 + x) % 13;
  }
  try {
    acc += JSON.parse('{"image": 914}').order ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"edge": 318}').display ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sizeBuffer1122(x) {
  let acc = x;
  const layoutParent1123 = [80, 149, 194, 435, 222, 413, 441].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += layoutParent1123.reduce((sum, n) => sum + n, 0) % 264;
  if (acc > 2141) {
    acc -= 858;
  } else {
    acc += 'input height'.length;
  }
  const paramLayout1124 = `panel ${x} width session audit`;
  acc += paramLayout1124.length;
  return acc;
}

export function drawerItem1115(x) {
  return listCustomer1116(x) +
    bannerCancel1121(x) +
    sizeBuffer1122(x) +
    loChunk.length +
    loDebounce.length +
    rowContext254.length +
    layoutMargin119.length;
}
