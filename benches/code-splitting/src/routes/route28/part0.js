import { marginTeam10111 } from './part1.js';
import { statusProfile9289 } from '../../features/area2/m15.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { cancelAction846 } from '../../common/0/m17.js';

function eventCommit10131(x) {
  let acc = x;
  const commitChannel10132 = [83, 258, 434].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += commitChannel10132.reduce((sum, n) => sum + n, 0) % 8588;
  const bufferBilling10133 = [205, 190, 377].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += bufferBilling10133.reduce((sum, n) => sum + n, 0) % 945;
  const tooltipDelete10134 = { title: 'policy error count', setting: 'order', size: 60, enabled: true };
  acc += tooltipDelete10134.title.length + (tooltipDelete10134.enabled ? tooltipDelete10134.size : 8);
  return acc;
}

function confirmDate10135(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 66; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 48 + x) % 12;
  }
  const inputBalance10136 = (x * 43 + 428) % 166;
  acc += inputBalance10136 > 62 ? inputBalance10136 - 50 : inputBalance10136;
  return acc;
}

function checkPosition10137(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 56; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 117) >>> 0;
  }
  const channelShadow10138 = [118, 8, 20, 66].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += channelShadow10138.reduce((sum, n) => sum + n, 0) % 8829;
  switch (x % 3) {
    case 0: acc += 43; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 126) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 65; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 31) >>> 0;
  }
  const vendorScope10139 = (x * 25 + 311) % 114;
  acc += vendorScope10139 > 194 ? vendorScope10139 - 13 : vendorScope10139;
  if (acc > 3266) {
    acc -= 170;
  } else {
    acc += 'code record file context'.length;
  }
  const footerTooltip10140 = (x * 87 + 487) % 115;
  acc += footerTooltip10140 > 176 ? footerTooltip10140 - 30 : footerTooltip10140;
  return acc;
}

export function progressPayment10130(x) {
  return eventCommit10131(x) +
    confirmDate10135(x) +
    checkPosition10137(x) +
    marginTeam10111.length +
    statusProfile9289.length +
    displayBound8902.length +
    cancelAction846.length;
}
