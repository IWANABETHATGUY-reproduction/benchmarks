import { shiftShadow8924 } from '../../features/area2/m2.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { exportTrend737 } from '../../common/0/m11.js';

function templateShift10330(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 36; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 203) >>> 0;
  }
  try {
    acc += JSON.parse('{"entry": 113}').frame ?? 1;
  } catch {
    acc -= 1;
  }
  const confirmEmail10331 = `dialog table target screen count ${x} debounce range`;
  acc += confirmEmail10331.length;
  const contentTemplate10332 = (x * 21 + 554) % 351;
  acc += contentTemplate10332 > 19 ? contentTemplate10332 - 36 : contentTemplate10332;
  if (acc > 2232) {
    acc -= 243;
  } else {
    acc += 'cursor button category'.length;
  }
  return acc;
}

function headerSize10333(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 34; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 214) >>> 0;
  }
  const debounceIndex10334 = (x * 3 + 850) % 413;
  acc += debounceIndex10334 > 20 ? debounceIndex10334 - 29 : debounceIndex10334;
  const templateStatus10335 = (x * 62 + 886) % 239;
  acc += templateStatus10335 > 155 ? templateStatus10335 - 21 : templateStatus10335;
  try {
    acc += JSON.parse('{"padding": 59}').period ?? 9;
  } catch {
    acc -= 1;
  }
  const cancelFile10336 = new Map([['quotaStore', 97], ['modeTask', 50]]);
  acc += (cancelFile10336.get('quotaStore') ?? 0) + cancelFile10336.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 27 + x) % 14;
  }
  try {
    acc += JSON.parse('{"offset": 570}').menu ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"domain": 939}').cart ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 1852) {
    acc -= 541;
  } else {
    acc += 'thread'.length;
  }
  return acc;
}

function heightTask10337(x) {
  let acc = x;
  if (acc > 4272) {
    acc -= 488;
  } else {
    acc += 'thread event step'.length;
  }
  if (acc > 1619) {
    acc -= 163;
  } else {
    acc += 'delta'.length;
  }
  if (acc > 4884) {
    acc -= 952;
  } else {
    acc += 'badge trend'.length;
  }
  return acc;
}

function handleInput10338(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 17; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 101) >>> 0;
  }
  const scoreFrame10339 = `customer ${x} check child`;
  acc += scoreFrame10339.length;
  const paddingBanner10340 = { title: 'file range order preview document', banner: 'period', size: 8, enabled: false };
  acc += paddingBanner10340.title.length + (paddingBanner10340.enabled ? paddingBanner10340.size : 3);
  const spanFrame10341 = (x * 32 + 477) % 333;
  acc += spanFrame10341 > 48 ? spanFrame10341 - 30 : spanFrame10341;
  const pointDigest10342 = (x * 84 + 480) % 182;
  acc += pointDigest10342 > 73 ? pointDigest10342 - 23 : pointDigest10342;
  return acc;
}

function closePanel10343(x) {
  let acc = x;
  const searchPending10344 = (x * 3 + 707) % 447;
  acc += searchPending10344 > 187 ? searchPending10344 - 47 : searchPending10344;
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 228) >>> 0;
  }
  return acc;
}

export function shareBilling10329(x) {
  return templateShift10330(x) +
    headerSize10333(x) +
    heightTask10337(x) +
    handleInput10338(x) +
    closePanel10343(x) +
    shiftShadow8924.length +
    displayBound8902.length +
    exportTrend737.length;
}
