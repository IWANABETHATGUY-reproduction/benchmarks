import { headerOwner29241 } from './part4.js';
import { reportRange28350 } from '../../features/area13/m5.js';
import { iconPosition28372 } from '../../features/area13/m8.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { tabDate28854 } from '../../features/area13/m39.js';
import { scopeReview678 } from '../../common/0/m7.js';
import { auditLimit0 } from '../../core/m0.js';

class CartWorkspace29250 {
  constructor(x) {
    this.x = x;
  }
  fieldAnchor() {
    const x = this.x;
    let acc = x;
    const panelFocus29251 = [20, 269, 128, 276, 345, 25].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += panelFocus29251.reduce((sum, n) => sum + n, 0) % 4538;
    for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 7;
  }
    acc += this.supportError();
    acc += this.badgeModel();
    return acc;
  }
  supportError() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 15 + x) % 30;
  }
    switch (x % 3) {
    case 0: acc += 71; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 172) >>> 0;
  }
    return acc;
  }
  badgeModel() {
    const x = this.x;
    let acc = x;
    const cursorShare29252 = [150, 430, 152, 239, 426].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += cursorShare29252.reduce((sum, n) => sum + n, 0) % 357;
    for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 18;
  }
    return acc;
  }
}

class EntryBound29253 {
  constructor(x) {
    this.x = x;
  }
  countScope() {
    const x = this.x;
    let acc = x;
    const childBranch29254 = { title: 'timer locale message customer session locale', region: 'screen', size: 17, enabled: false };
  acc += childBranch29254.title.length + (childBranch29254.enabled ? childBranch29254.size : 5);
    try {
    acc += JSON.parse('{"digest": 873}').caption ?? 7;
  } catch {
    acc -= 1;
  }
    acc += this.auditSample();
    acc += this.mergeProfile();
    return acc;
  }
  auditSample() {
    const x = this.x;
    let acc = x;
    if (acc > 3081) {
    acc -= 483;
  } else {
    acc += 'search entry owner result'.length;
  }
    const noticeTable29255 = `cell ${x} document order`;
  acc += noticeTable29255.length;
    return acc;
  }
  mergeProfile() {
    const x = this.x;
    let acc = x;
    if (acc > 802) {
    acc -= 127;
  } else {
    acc += 'sample owner table city'.length;
  }
    const queryMenu29256 = { title: 'member action queue shadow locale', profile: 'screen', size: 9, enabled: true };
  acc += queryMenu29256.title.length + (queryMenu29256.enabled ? queryMenu29256.size : 6);
    return acc;
  }
}

function memberIssue29257(x) {
  let acc = x;
  const domainCache29258 = (x * 58 + 832) % 94;
  acc += domainCache29258 > 198 ? domainCache29258 - 39 : domainCache29258;
  const accountLocale29259 = new Map([['chartFrame', 31], ['themePolicy', 6], ['paddingTemplate', 59]]);
  acc += (accountLocale29259.get('chartFrame') ?? 0) + accountLocale29259.size;
  const frameProject29260 = [471, 148, 79].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += frameProject29260.reduce((sum, n) => sum + n, 0) % 302;
  const projectAsset29261 = { title: 'audit series record scope edge', feature: 'source', size: 49, enabled: false };
  acc += projectAsset29261.title.length + (projectAsset29261.enabled ? projectAsset29261.size : 9);
  for (let i = 0; i < 2; i++) {
    acc += (i * 38 + x) % 16;
  }
  return acc;
}

export function billingBound29249(x) {
  return new CartWorkspace29250(x).fieldAnchor() +
    new EntryBound29253(x).countScope() +
    memberIssue29257(x) +
    headerOwner29241.length +
    reportRange28350.length +
    iconPosition28372.length +
    pointQuery28298.length +
    tabDate28854.length +
    scopeReview678.length +
    auditLimit0.length;
}
