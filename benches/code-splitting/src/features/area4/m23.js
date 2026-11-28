import { buttonConfig12381 } from './m1.js';
import { handleRoute12550 } from './m11.js';
import { layoutMargin119 } from '../../core/m7.js';

function quotaComment12714(x) {
  let acc = x;
  if (acc > 3383) {
    acc -= 360;
  } else {
    acc += 'debounce'.length;
  }
  if (acc > 1848) {
    acc -= 985;
  } else {
    acc += 'schedule'.length;
  }
  switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 227) >>> 0;
  }
  const dateCell12715 = new Map([['channelContact', 52], ['ruleLocale', 72], ['balanceVisible', 47], ['reviewStream', 78]]);
  acc += (dateCell12715.get('channelContact') ?? 0) + dateCell12715.size;
  if (acc > 2606) {
    acc -= 896;
  } else {
    acc += 'chart'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 71 + x) % 30;
  }
  switch (x % 5) {
    case 0: acc += 70; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 124) >>> 0;
  }
  return acc;
}

class BorderNotice12716 {
  constructor(x) {
    this.x = x;
  }
  flagTooltip() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"delta": 296}').visible ?? 5;
  } catch {
    acc -= 1;
  }
    if (acc > 3066) {
    acc -= 499;
  } else {
    acc += 'commit'.length;
  }
    if (acc > 1789) {
    acc -= 942;
  } else {
    acc += 'target address workspace focus'.length;
  }
    try {
    acc += JSON.parse('{"step": 537}').width ?? 9;
  } catch {
    acc -= 1;
  }
    const batchQuota12717 = (x * 52 + 202) % 284;
  acc += batchQuota12717 > 87 ? batchQuota12717 - 1 : batchQuota12717;
    try {
    acc += JSON.parse('{"marker": 491}').list ?? 9;
  } catch {
    acc -= 1;
  }
    switch (x % 4) {
    case 0: acc += 87; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 26) >>> 0;
  }
    const sortContact12718 = (x * 90 + 863) % 178;
  acc += sortContact12718 > 182 ? sortContact12718 - 19 : sortContact12718;
    return acc;
  }
}

function numberValue12719(x) {
  let acc = x;
  const spanRole12720 = new Map([['queryQuery', 99], ['anchorAddress', 35], ['contextBorder', 84]]);
  acc += (spanRole12720.get('queryQuery') ?? 0) + spanRole12720.size;
  const projectDocument12721 = (x * 30 + 540) % 286;
  acc += projectDocument12721 > 108 ? projectDocument12721 - 3 : projectDocument12721;
  const optionImage12722 = `value index ${x} code`;
  acc += optionImage12722.length;
  if (acc > 4189) {
    acc -= 404;
  } else {
    acc += 'history route template sheet'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 72 + x) % 25;
  }
  return acc;
}

export function clientHistory12713(x) {
  return quotaComment12714(x) +
    new BorderNotice12716(x).flagTooltip() +
    numberValue12719(x) +
    buttonConfig12381.length +
    handleRoute12550.length +
    layoutMargin119.length;
}
