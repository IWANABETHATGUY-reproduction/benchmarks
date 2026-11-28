import { indexFile23537 } from './part6.js';
import { mergeApply23232 } from '../../features/area10/m25.js';
import { commitDelta22870 } from '../../features/area10/m5.js';
import { cartCategory631 } from '../../common/0/m0.js';

function activePending23555(x) {
  let acc = x;
  if (acc > 3209) {
    acc -= 509;
  } else {
    acc += 'series point'.length;
  }
  const cursorLink23556 = { title: 'entry item tab', block: 'list', size: 22, enabled: false };
  acc += cursorLink23556.title.length + (cursorLink23556.enabled ? cursorLink23556.size : 5);
  switch (x % 3) {
    case 0: acc += 89; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 169) >>> 0;
  }
  if (acc > 4813) {
    acc -= 636;
  } else {
    acc += 'screen field picker'.length;
  }
  const rowCart23557 = [97, 215, 319, 128, 482].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += rowCart23557.reduce((sum, n) => sum + n, 0) % 6276;
  const layoutEvent23558 = (x * 68 + 724) % 479;
  acc += layoutEvent23558 > 157 ? layoutEvent23558 - 31 : layoutEvent23558;
  return acc;
}

function pixelWidth23559(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"dialog": 426}').editor ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"cart": 789}').issue ?? 4;
  } catch {
    acc -= 1;
  }
  const addressConfirm23560 = (x * 80 + 459) % 314;
  acc += addressConfirm23560 > 117 ? addressConfirm23560 - 1 : addressConfirm23560;
  const hoverBranch23561 = (x * 37 + 239) % 124;
  acc += hoverBranch23561 > 40 ? hoverBranch23561 - 1 : hoverBranch23561;
  const metricRole23562 = `policy report action format draft ${x} edge padding order`;
  acc += metricRole23562.length;
  return acc;
}

function summaryPixel23563(x) {
  let acc = x;
  const applyShadow23564 = [57, 459, 234, 394, 75, 194, 68, 420].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += applyShadow23564.reduce((sum, n) => sum + n, 0) % 1315;
  const titleProject23565 = (x * 51 + 38) % 63;
  acc += titleProject23565 > 145 ? titleProject23565 - 44 : titleProject23565;
  switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 23) >>> 0;
  }
  const detailMember23566 = new Map([['historyVisible', 2], ['invoiceValue', 53]]);
  acc += (detailMember23566.get('historyVisible') ?? 0) + detailMember23566.size;
  return acc;
}

function pointInput23567(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 9; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 94) >>> 0;
  }
  const ticketCard23568 = [461, 126, 33, 385].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += ticketCard23568.reduce((sum, n) => sum + n, 0) % 8578;
  switch (x % 5) {
    case 0: acc += 5; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 65) >>> 0;
  }
  const detailCustomer23569 = `dashboard ${x} number thread frame task`;
  acc += detailCustomer23569.length;
  switch (x % 3) {
    case 0: acc += 48; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 96) >>> 0;
  }
  if (acc > 1217) {
    acc -= 253;
  } else {
    acc += 'route file display page'.length;
  }
  if (acc > 2515) {
    acc -= 969;
  } else {
    acc += 'quota'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 71 + x) % 28;
  }
  const cursorBadge23570 = new Map([['domainSection', 81], ['toggleActive', 38], ['formatPreview', 50], ['ownerFocus', 83]]);
  acc += (cursorBadge23570.get('domainSection') ?? 0) + cursorBadge23570.size;
  return acc;
}

function quotaCity23571(x) {
  let acc = x;
  const groupAsset23572 = { title: 'calendar apply region span', target: 'rule', size: 44, enabled: true };
  acc += groupAsset23572.title.length + (groupAsset23572.enabled ? groupAsset23572.size : 5);
  for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 12;
  }
  try {
    acc += JSON.parse('{"task": 114}').active ?? 7;
  } catch {
    acc -= 1;
  }
  const messageCell23573 = [385, 374, 86, 232, 463, 328].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += messageCell23573.reduce((sum, n) => sum + n, 0) % 3231;
  return acc;
}

function zoneQuota23574(x) {
  let acc = x;
  const priceSize23575 = [146, 180, 300, 142, 345, 5, 194, 106].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += priceSize23575.reduce((sum, n) => sum + n, 0) % 9377;
  const sessionBlock23576 = [46, 29, 211, 271].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += sessionBlock23576.reduce((sum, n) => sum + n, 0) % 2220;
  return acc;
}

export function paramDomain23554(x) {
  return activePending23555(x) +
    pixelWidth23559(x) +
    summaryPixel23563(x) +
    pointInput23567(x) +
    quotaCity23571(x) +
    zoneQuota23574(x) +
    indexFile23537.length +
    mergeApply23232.length +
    commitDelta22870.length +
    cartCategory631.length;
}
