import { fileBuffer17156 } from './part2.js';
import { assetSelect15791 } from '../../features/area6/m7.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { tagFlag130 } from '../../core/m8.js';

function windowCluster17195(x) {
  let acc = x;
  const clientCaption17196 = { title: 'user period error track menu', window: 'date', size: 17, enabled: false };
  acc += clientCaption17196.title.length + (clientCaption17196.enabled ? clientCaption17196.size : 4);
  const balanceBilling17197 = [388, 414, 476, 445, 449].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += balanceBilling17197.reduce((sum, n) => sum + n, 0) % 7094;
  try {
    acc += JSON.parse('{"timer": 987}').region ?? 1;
  } catch {
    acc -= 1;
  }
  const memberMerge17198 = { title: 'section series loader border', summary: 'header', size: 9, enabled: false };
  acc += memberMerge17198.title.length + (memberMerge17198.enabled ? memberMerge17198.size : 8);
  const applyCollapse17199 = [233, 9, 29].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += applyCollapse17199.reduce((sum, n) => sum + n, 0) % 3035;
  const boundFooter17200 = { title: 'block action metric balance billing', anchor: 'view', size: 47, enabled: false };
  acc += boundFooter17200.title.length + (boundFooter17200.enabled ? boundFooter17200.size : 8);
  const lookupLocale17201 = new Map([['cursorThread', 26], ['viewToken', 55], ['sampleSpan', 41], ['reviewTarget', 58], ['linkDelta', 27]]);
  acc += (lookupLocale17201.get('cursorThread') ?? 0) + lookupLocale17201.size;
  return acc;
}

class CodePoint17202 {
  constructor(x) {
    this.x = x;
  }
  valueItem() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"detail": 587}').width ?? 8;
  } catch {
    acc -= 1;
  }
    acc += this.projectDraft();
    acc += this.auditField();
    return acc;
  }
  projectDraft() {
    const x = this.x;
    let acc = x;
    const valueActive17203 = (x * 83 + 749) % 102;
  acc += valueActive17203 > 100 ? valueActive17203 - 4 : valueActive17203;
    return acc;
  }
  auditField() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"display": 481}').message ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function monthPolicy17204(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"dashboard": 200}').toggle ?? 3;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"action": 393}').border ?? 6;
  } catch {
    acc -= 1;
  }
  const invoiceBuffer17205 = [240, 21, 425, 193, 445, 118, 233, 357].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += invoiceBuffer17205.reduce((sum, n) => sum + n, 0) % 7593;
  switch (x % 5) {
    case 0: acc += 11; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 225) >>> 0;
  }
  const dialogPrice17206 = `workspace visible summary model ${x} metric apply profile view`;
  acc += dialogPrice17206.length;
  const channelExport17207 = { title: 'select collapse panel notice route', batch: 'chart', size: 25, enabled: true };
  acc += channelExport17207.title.length + (channelExport17207.enabled ? channelExport17207.size : 7);
  return acc;
}

class CacheReview17208 {
  constructor(x) {
    this.x = x;
  }
  windowQuota() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 59; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 150) >>> 0;
  }
    const fieldCell17209 = (x * 79 + 541) % 391;
  acc += fieldCell17209 > 150 ? fieldCell17209 - 49 : fieldCell17209;
    acc += this.offsetError();
    return acc;
  }
  offsetError() {
    const x = this.x;
    let acc = x;
    if (acc > 4343) {
    acc -= 615;
  } else {
    acc += 'link summary input option'.length;
  }
    const heightDisplay17210 = new Map([['folderQuery', 97], ['ticketPayment', 7], ['fieldCheck', 53], ['modalMenu', 71]]);
  acc += (heightDisplay17210.get('folderQuery') ?? 0) + heightDisplay17210.size;
    return acc;
  }
}

function iconCode17211(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 55 + x) % 22;
  }
  const paramShare17212 = `link buffer hover ${x} thread scope balance batch`;
  acc += paramShare17212.length;
  const routeExpand17213 = (x * 75 + 23) % 271;
  acc += routeExpand17213 > 194 ? routeExpand17213 - 2 : routeExpand17213;
  if (acc > 1943) {
    acc -= 828;
  } else {
    acc += 'number shadow check input'.length;
  }
  const metricTotal17214 = (x * 50 + 875) % 46;
  acc += metricTotal17214 > 6 ? metricTotal17214 - 40 : metricTotal17214;
  return acc;
}

export function colorParent17194(x) {
  return windowCluster17195(x) +
    new CodePoint17202(x).valueItem() +
    monthPolicy17204(x) +
    new CacheReview17208(x).windowQuota() +
    iconCode17211(x) +
    fileBuffer17156.length +
    assetSelect15791.length +
    noticeStatus15708.length +
    tagFlag130.length;
}
