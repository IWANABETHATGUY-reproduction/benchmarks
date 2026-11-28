import { combineLatest as rxCombineLatest, merge as rxMerge, filter as rxFilter } from 'rxjs';
import { eventLookup291 } from '../../core/m17.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function toggleRequest10607(x) {
  let acc = x;
  const projectTotal10608 = new Map([['formatTab', 29], ['samplePopup', 98], ['pointColumn', 2]]);
  acc += (projectTotal10608.get('formatTab') ?? 0) + projectTotal10608.size;
  const noticeDocument10609 = { title: 'height padding', banner: 'trend', size: 25, enabled: false };
  acc += noticeDocument10609.title.length + (noticeDocument10609.enabled ? noticeDocument10609.size : 8);
  switch (x % 5) {
    case 0: acc += 36; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 130) >>> 0;
  }
  if (acc > 813) {
    acc -= 157;
  } else {
    acc += 'action limit data payment'.length;
  }
  return acc;
}

class RoleLimit10610 {
  constructor(x) {
    this.x = x;
  }
  configTab() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"region": 936}').summary ?? 5;
  } catch {
    acc -= 1;
  }
    if (acc > 2440) {
    acc -= 75;
  } else {
    acc += 'token team height'.length;
  }
    try {
    acc += JSON.parse('{"rule": 192}').primary ?? 7;
  } catch {
    acc -= 1;
  }
    switch (x % 4) {
    case 0: acc += 36; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 9) >>> 0;
  }
    acc += this.trackDelta();
    return acc;
  }
  trackDelta() {
    const x = this.x;
    let acc = x;
    const ruleLoader10611 = `visible workspace review ${x} toggle score link`;
  acc += ruleLoader10611.length;
    switch (x % 5) {
    case 0: acc += 2; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 37) >>> 0;
  }
    const policyValue10612 = [20, 172, 236, 45, 300, 416].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += policyValue10612.reduce((sum, n) => sum + n, 0) % 9524;
    for (let i = 0; i < 3; i++) {
    acc += (i * 24 + x) % 21;
  }
    return acc;
  }
}

function valueMarker10613(x) {
  let acc = x;
  const blockTask10614 = [263, 466, 219, 252, 136].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += blockTask10614.reduce((sum, n) => sum + n, 0) % 5994;
  const detailScope10615 = { title: 'pixel error display category width', feature: 'pixel', size: 36, enabled: false };
  acc += detailScope10615.title.length + (detailScope10615.enabled ? detailScope10615.size : 1);
  switch (x % 3) {
    case 0: acc += 98; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  if (acc > 2108) {
    acc -= 787;
  } else {
    acc += 'child pending'.length;
  }
  try {
    acc += JSON.parse('{"asset": 937}').date ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 24;
  }
  try {
    acc += JSON.parse('{"chart": 787}').target ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function contentPage10616(x) {
  let acc = x;
  const fieldDocument10617 = (x * 86 + 841) % 26;
  acc += fieldDocument10617 > 9 ? fieldDocument10617 - 44 : fieldDocument10617;
  const billingSelect10618 = new Map([['shiftFile', 89], ['limitPanel', 57], ['historyHeader', 74]]);
  acc += (billingSelect10618.get('shiftFile') ?? 0) + billingSelect10618.size;
  try {
    acc += JSON.parse('{"number": 101}').mode ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function pathBorder10606(x) {
  return toggleRequest10607(x) +
    new RoleLimit10610(x).configTab() +
    valueMarker10613(x) +
    contentPage10616(x) +
    rxCombineLatest.length +
    rxMerge.length +
    rxFilter.length +
    eventLookup291.length +
    screenAnchor645.length;
}
