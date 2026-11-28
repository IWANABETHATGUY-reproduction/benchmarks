import { isEqual as loIsEqual } from 'lodash-es';
import { sizeTeam14006 } from './m1.js';
import { domainFilter14037 } from './m4.js';
import { scheduleEditor116 } from '../../core/m6.js';

function tabCard14453(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 27; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 75) >>> 0;
  }
  const documentRange14454 = [343, 443, 194, 268, 367, 497, 282].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += documentRange14454.reduce((sum, n) => sum + n, 0) % 3043;
  const framePending14455 = new Map([['dateCommit', 40], ['reviewButton', 80]]);
  acc += (framePending14455.get('dateCommit') ?? 0) + framePending14455.size;
  return acc;
}

class PeriodLimit14456 {
  constructor(x) {
    this.x = x;
  }
  cartRule() {
    const x = this.x;
    let acc = x;
    const policyContact14457 = { title: 'edge menu window debounce check', result: 'address', size: 28, enabled: false };
  acc += policyContact14457.title.length + (policyContact14457.enabled ? policyContact14457.size : 6);
    const sampleContact14458 = new Map([['workspaceLookup', 15], ['formatAccount', 91], ['anchorSetting', 4]]);
  acc += (sampleContact14458.get('workspaceLookup') ?? 0) + sampleContact14458.size;
    acc += this.contentDocument();
    return acc;
  }
  contentDocument() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 17;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 14;
  }
    return acc;
  }
}

class ReportCell14459 {
  constructor(x) {
    this.x = x;
  }
  batchCaption() {
    const x = this.x;
    let acc = x;
    const timerHistory14460 = (x * 78 + 23) % 201;
  acc += timerHistory14460 > 163 ? timerHistory14460 - 6 : timerHistory14460;
    const scoreDetail14461 = new Map([['teamBranch', 24], ['uploadProject', 19]]);
  acc += (scoreDetail14461.get('teamBranch') ?? 0) + scoreDetail14461.size;
    const orderWorkspace14462 = { title: 'screen plan share domain merge list', balance: 'status', size: 40, enabled: false };
  acc += orderWorkspace14462.title.length + (orderWorkspace14462.enabled ? orderWorkspace14462.size : 6);
    switch (x % 4) {
    case 0: acc += 22; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 103) >>> 0;
  }
    acc += this.iconEntry();
    return acc;
  }
  iconEntry() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"entry": 569}').popup ?? 7;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"limit": 842}').filter ?? 2;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 95; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 240) >>> 0;
  }
    try {
    acc += JSON.parse('{"tooltip": 113}').device ?? 4;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function searchCity14463(x) {
  let acc = x;
  const captionDomain14464 = new Map([['marginSort', 94], ['valueRow', 19], ['monthChild', 95], ['assetParam', 47]]);
  acc += (captionDomain14464.get('marginSort') ?? 0) + captionDomain14464.size;
  const memberActive14465 = new Map([['chartBuffer', 91], ['tagAnchor', 39]]);
  acc += (memberActive14465.get('chartBuffer') ?? 0) + memberActive14465.size;
  const frameBorder14466 = `customer editor handle source quota ${x} timer`;
  acc += frameBorder14466.length;
  return acc;
}

function heightDigest14467(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 31 + x) % 28;
  }
  const vendorPayment14468 = [299, 422, 363, 381, 149, 41, 359, 281].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += vendorPayment14468.reduce((sum, n) => sum + n, 0) % 8221;
  try {
    acc += JSON.parse('{"order": 412}').support ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 70 + x) % 21;
  }
  const shareZone14469 = (x * 24 + 214) % 141;
  acc += shareZone14469 > 145 ? shareZone14469 - 17 : shareZone14469;
  return acc;
}

function branchStep14470(x) {
  let acc = x;
  const heightFolder14471 = `request ticket locale ${x} detail`;
  acc += heightFolder14471.length;
  const popupCache14472 = (x * 3 + 372) % 271;
  acc += popupCache14472 > 123 ? popupCache14472 - 22 : popupCache14472;
  const confirmIndex14473 = new Map([['versionMessage', 34], ['shareAudit', 79], ['chartExpand', 15]]);
  acc += (confirmIndex14473.get('versionMessage') ?? 0) + confirmIndex14473.size;
  return acc;
}

export function hiddenScope14452(x) {
  return tabCard14453(x) +
    new PeriodLimit14456(x).cartRule() +
    new ReportCell14459(x).batchCaption() +
    searchCity14463(x) +
    heightDigest14467(x) +
    branchStep14470(x) +
    loIsEqual.length +
    sizeTeam14006.length +
    domainFilter14037.length +
    scheduleEditor116.length;
}
