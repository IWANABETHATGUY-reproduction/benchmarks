import { routeExport10087 } from './part3.js';
import { bannerSeries8970 } from '../../features/area2/m4.js';
import { tabDevice9011 } from '../../features/area2/m7.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function fieldButton10107(x) {
  let acc = x;
  const entryMedia10108 = new Map([['contactPosition', 34], ['edgeScope', 59], ['featureBatch', 92], ['parentMargin', 65]]);
  acc += (entryMedia10108.get('contactPosition') ?? 0) + entryMedia10108.size;
  try {
    acc += JSON.parse('{"menu": 401}').notice ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"billing": 632}').span ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 1624) {
    acc -= 252;
  } else {
    acc += 'member toggle target'.length;
  }
  return acc;
}

class DateSearch10109 {
  constructor(x) {
    this.x = x;
  }
  domainError() {
    const x = this.x;
    let acc = x;
    const activeRequest10110 = `draft ${x} tooltip item banner`;
  acc += activeRequest10110.length;
    acc += this.ruleDrawer();
    acc += this.memberEmail();
    return acc;
  }
  ruleDrawer() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 43; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 32) >>> 0;
  }
    return acc;
  }
  memberEmail() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"client": 463}').store ?? 4;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function displayRow10106(x) {
  return fieldButton10107(x) +
    new DateSearch10109(x).domainError() +
    routeExport10087.length +
    bannerSeries8970.length +
    tabDevice9011.length +
    tagStore8868.length +
    displayBound8902.length +
    screenAnchor645.length;
}
