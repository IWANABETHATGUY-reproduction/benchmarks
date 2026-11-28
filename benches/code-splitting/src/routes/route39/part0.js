import { primarySupport11512 } from './part1.js';
import { draftPanel10945 } from '../../features/area3/m22.js';
import { pathBorder10606 } from '../../features/area3/m3.js';
import { confirmRegion10754 } from '../../features/area3/m9.js';

function framePixel11534(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"comment": 718}').email ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"cancel": 620}').config ?? 2;
  } catch {
    acc -= 1;
  }
  const teamStream11535 = `city tag result ${x} comment`;
  acc += teamStream11535.length;
  try {
    acc += JSON.parse('{"comment": 511}').bound ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 23 + x) % 16;
  }
  return acc;
}

function queuePeriod11536(x) {
  let acc = x;
  const shiftFilter11537 = { title: 'delta support picker sheet store caption', cart: 'payment', size: 10, enabled: true };
  acc += shiftFilter11537.title.length + (shiftFilter11537.enabled ? shiftFilter11537.size : 1);
  const windowStore11538 = `cart style ${x} handle result`;
  acc += windowStore11538.length;
  const hiddenParam11539 = (x * 80 + 127) % 200;
  acc += hiddenParam11539 > 33 ? hiddenParam11539 - 16 : hiddenParam11539;
  const cartLink11540 = (x * 63 + 6) % 338;
  acc += cartLink11540 > 167 ? cartLink11540 - 33 : cartLink11540;
  return acc;
}

function buttonBorder11541(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"rule": 120}').role ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 58 + x) % 12;
  }
  try {
    acc += JSON.parse('{"history": 219}').screen ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 2257) {
    acc -= 176;
  } else {
    acc += 'active'.length;
  }
  const rangeRole11542 = [141, 174, 11, 433, 438, 45].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += rangeRole11542.reduce((sum, n) => sum + n, 0) % 285;
  for (let i = 0; i < 3; i++) {
    acc += (i * 42 + x) % 10;
  }
  try {
    acc += JSON.parse('{"domain": 679}').model ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function pickerImage11543(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"drawer": 676}').pending ?? 6;
  } catch {
    acc -= 1;
  }
  const ruleMonth11544 = new Map([['scheduleEmail', 96], ['checkAction', 55], ['positionIndex', 33], ['documentSource', 65]]);
  acc += (ruleMonth11544.get('scheduleEmail') ?? 0) + ruleMonth11544.size;
  const frameDomain11545 = (x * 44 + 875) % 21;
  acc += frameDomain11545 > 117 ? frameDomain11545 - 11 : frameDomain11545;
  return acc;
}

function userVendor11546(x) {
  let acc = x;
  const detailOwner11547 = { title: 'sort color score', shadow: 'block', size: 7, enabled: false };
  acc += detailOwner11547.title.length + (detailOwner11547.enabled ? detailOwner11547.size : 2);
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 19;
  }
  const inputToken11548 = `payment route task ${x} table path count`;
  acc += inputToken11548.length;
  return acc;
}

function billingVisible11549(x) {
  let acc = x;
  const categoryGroup11550 = (x * 17 + 884) % 195;
  acc += categoryGroup11550 > 33 ? categoryGroup11550 - 45 : categoryGroup11550;
  if (acc > 263) {
    acc -= 973;
  } else {
    acc += 'panel pending button limit'.length;
  }
  const visibleEmail11551 = new Map([['tableReview', 76], ['statusCursor', 35], ['calendarPeriod', 22], ['badgeSheet', 66], ['assetCell', 52]]);
  acc += (visibleEmail11551.get('tableReview') ?? 0) + visibleEmail11551.size;
  if (acc > 2986) {
    acc -= 515;
  } else {
    acc += 'entry route'.length;
  }
  const recordDelta11552 = `row share ${x} customer session close apply zone`;
  acc += recordDelta11552.length;
  return acc;
}

export function deleteBranch11533(x) {
  return framePixel11534(x) +
    queuePeriod11536(x) +
    buttonBorder11541(x) +
    pickerImage11543(x) +
    userVendor11546(x) +
    billingVisible11549(x) +
    primarySupport11512.length +
    draftPanel10945.length +
    pathBorder10606.length +
    confirmRegion10754.length;
}
