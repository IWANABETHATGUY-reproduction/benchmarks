import { limitStatus16482 } from './part1.js';
import { themeApply16020 } from '../../features/area6/m25.js';
import { versionMargin15736 } from '../../features/area6/m2.js';
import { screenAnchor645 } from '../../common/0/m2.js';
import { auditLimit0 } from '../../core/m0.js';

class ShiftLink16511 {
  constructor(x) {
    this.x = x;
  }
  supportMargin() {
    const x = this.x;
    let acc = x;
    if (acc > 4532) {
    acc -= 370;
  } else {
    acc += 'span menu banner'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 38 + x) % 17;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 23 + x) % 25;
  }
    acc += this.balanceSession();
    acc += this.historyTotal();
    return acc;
  }
  balanceSession() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 37; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 218) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 10;
  }
    if (acc > 1220) {
    acc -= 571;
  } else {
    acc += 'dashboard layout'.length;
  }
    return acc;
  }
  historyTotal() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"record": 674}').pixel ?? 6;
  } catch {
    acc -= 1;
  }
    const uploadAction16512 = [158, 438, 428, 320, 309].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += uploadAction16512.reduce((sum, n) => sum + n, 0) % 6216;
    try {
    acc += JSON.parse('{"chart": 437}').quota ?? 7;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function eventContact16513(x) {
  let acc = x;
  if (acc > 760) {
    acc -= 148;
  } else {
    acc += 'field path param'.length;
  }
  try {
    acc += JSON.parse('{"visible": 637}').picker ?? 5;
  } catch {
    acc -= 1;
  }
  const collapseScope16514 = new Map([['priceCity', 13], ['borderPopup', 46]]);
  acc += (collapseScope16514.get('priceCity') ?? 0) + collapseScope16514.size;
  switch (x % 3) {
    case 0: acc += 21; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 130) >>> 0;
  }
  const searchTheme16515 = [442, 483, 173].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += searchTheme16515.reduce((sum, n) => sum + n, 0) % 7002;
  const metricDialog16516 = { title: 'confirm setting ticket', action: 'hover', size: 10, enabled: false };
  acc += metricDialog16516.title.length + (metricDialog16516.enabled ? metricDialog16516.size : 7);
  switch (x % 4) {
    case 0: acc += 78; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 178) >>> 0;
  }
  return acc;
}

export function trendBuffer16510(x) {
  return new ShiftLink16511(x).supportMargin() +
    eventContact16513(x) +
    limitStatus16482.length +
    themeApply16020.length +
    versionMargin15736.length +
    screenAnchor645.length +
    auditLimit0.length;
}
