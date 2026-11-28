import { expandFeature24 } from '../../core/m2.js';
import { amountSize411 } from '../../core/m25.js';
import { cartCategory631 } from '../0/m0.js';

function shareSession2526(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 39 + x) % 17;
  }
  const pixelPoint2527 = [150, 87, 435].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += pixelPoint2527.reduce((sum, n) => sum + n, 0) % 1693;
  const sheetRequest2528 = (x * 11 + 889) % 484;
  acc += sheetRequest2528 > 88 ? sheetRequest2528 - 29 : sheetRequest2528;
  for (let i = 0; i < 4; i++) {
    acc += (i * 36 + x) % 16;
  }
  const tagPanel2529 = { title: 'menu query policy screen category check', badge: 'title', size: 47, enabled: false };
  acc += tagPanel2529.title.length + (tagPanel2529.enabled ? tagPanel2529.size : 2);
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 30;
  }
  const borderTask2530 = new Map([['toggleRow', 43], ['addressMenu', 98], ['rowSetting', 15], ['userChart', 46]]);
  acc += (borderTask2530.get('toggleRow') ?? 0) + borderTask2530.size;
  const screenHeader2531 = [102, 162, 119].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += screenHeader2531.reduce((sum, n) => sum + n, 0) % 3085;
  return acc;
}

function titleQuota2532(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 55; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 188) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 18; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 157) >>> 0;
  }
  if (acc > 2928) {
    acc -= 675;
  } else {
    acc += 'dashboard'.length;
  }
  if (acc > 767) {
    acc -= 393;
  } else {
    acc += 'path'.length;
  }
  return acc;
}

export function entryMessage2525(x) {
  return shareSession2526(x) +
    titleQuota2532(x) +
    expandFeature24.length +
    amountSize411.length +
    cartCategory631.length;
}
