import { expandFeature24 } from '../../core/m2.js';

function sectionCheck17570(x) {
  let acc = x;
  const captionMonth17571 = `search ${x} apply table`;
  acc += captionMonth17571.length;
  const entryDelta17572 = new Map([['teamBanner', 12], ['focusCancel', 46], ['domainSpan', 31], ['policyToken', 63], ['confirmStatus', 52]]);
  acc += (entryDelta17572.get('teamBanner') ?? 0) + entryDelta17572.size;
  if (acc > 253) {
    acc -= 72;
  } else {
    acc += 'view'.length;
  }
  switch (x % 3) {
    case 0: acc += 15; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  return acc;
}

class TrendTitle17573 {
  constructor(x) {
    this.x = x;
  }
  modelRole() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"editor": 898}').sort ?? 2;
  } catch {
    acc -= 1;
  }
    acc += this.mediaRoute();
    acc += this.mediaStyle();
    return acc;
  }
  mediaRoute() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"issue": 945}').thread ?? 2;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  mediaStyle() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"media": 846}').banner ?? 1;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function versionData17574(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 83; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 199) >>> 0;
  }
  const limitValue17575 = `city layout display cart quota ${x} customer source`;
  acc += limitValue17575.length;
  const badgePopup17576 = { title: 'group search hover code support', padding: 'month', size: 51, enabled: false };
  acc += badgePopup17576.title.length + (badgePopup17576.enabled ? badgePopup17576.size : 8);
  if (acc > 3996) {
    acc -= 618;
  } else {
    acc += 'hidden'.length;
  }
  const regionIcon17577 = `track scale window height media ${x} title history`;
  acc += regionIcon17577.length;
  const billingDocument17578 = (x * 11 + 110) % 43;
  acc += billingDocument17578 > 95 ? billingDocument17578 - 25 : billingDocument17578;
  try {
    acc += JSON.parse('{"point": 848}').status ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function settingRoute17579(x) {
  let acc = x;
  const teamPeriod17580 = { title: 'template data client pending', padding: 'result', size: 56, enabled: true };
  acc += teamPeriod17580.title.length + (teamPeriod17580.enabled ? teamPeriod17580.size : 8);
  const visibleTable17581 = [231, 433, 38, 89, 404, 194, 32].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += visibleTable17581.reduce((sum, n) => sum + n, 0) % 4271;
  const folderSlot17582 = { title: 'padding record', action: 'status', size: 44, enabled: false };
  acc += folderSlot17582.title.length + (folderSlot17582.enabled ? folderSlot17582.size : 5);
  try {
    acc += JSON.parse('{"child": 580}').card ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 22;
  }
  return acc;
}

function chartMonth17583(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"list": 37}').issue ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 85; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 98) >>> 0;
  }
  return acc;
}

export function timerCard17569(x) {
  return sectionCheck17570(x) +
    new TrendTitle17573(x).modelRole() +
    versionData17574(x) +
    settingRoute17579(x) +
    chartMonth17583(x) +
    expandFeature24.length;
}
