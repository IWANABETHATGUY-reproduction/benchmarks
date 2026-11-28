import { targetCursor30067 } from './m14.js';
import { auditLimit0 } from '../../core/m0.js';

function shadowHover30267(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 34 + x) % 8;
  }
  const groupSession30268 = new Map([['debounceTeam', 97], ['configIssue', 77], ['shiftCursor', 23], ['clusterResult', 33], ['trackGroup', 18]]);
  acc += (groupSession30268.get('debounceTeam') ?? 0) + groupSession30268.size;
  const pickerWorkspace30269 = { title: 'padding report update', frame: 'thread', size: 41, enabled: true };
  acc += pickerWorkspace30269.title.length + (pickerWorkspace30269.enabled ? pickerWorkspace30269.size : 6);
  switch (x % 4) {
    case 0: acc += 84; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 243) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 64; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 240) >>> 0;
  }
  const cardApply30270 = new Map([['loaderPolicy', 91], ['limitBanner', 46], ['commentInvoice', 74], ['assetInput', 15]]);
  acc += (cardApply30270.get('loaderPolicy') ?? 0) + cardApply30270.size;
  const queueCategory30271 = { title: 'plan confirm position', scale: 'height', size: 59, enabled: false };
  acc += queueCategory30271.title.length + (queueCategory30271.enabled ? queueCategory30271.size : 5);
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 23;
  }
  return acc;
}

function workspaceOrder30272(x) {
  let acc = x;
  if (acc > 3388) {
    acc -= 532;
  } else {
    acc += 'address notice version'.length;
  }
  if (acc > 4143) {
    acc -= 280;
  } else {
    acc += 'draft batch pending cart'.length;
  }
  const orderProfile30273 = new Map([['featureDelete', 50], ['deltaVendor', 18]]);
  acc += (orderProfile30273.get('featureDelete') ?? 0) + orderProfile30273.size;
  const tableSheet30274 = (x * 33 + 707) % 435;
  acc += tableSheet30274 > 26 ? tableSheet30274 - 1 : tableSheet30274;
  if (acc > 3478) {
    acc -= 389;
  } else {
    acc += 'block review plan'.length;
  }
  const iconFrame30275 = (x * 17 + 446) % 13;
  acc += iconFrame30275 > 23 ? iconFrame30275 - 45 : iconFrame30275;
  return acc;
}

function flagTimer30276(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 69; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 34) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 20 + x) % 23;
  }
  const issueHandle30277 = new Map([['querySize', 57], ['exportShare', 55], ['badgeTrend', 51]]);
  acc += (issueHandle30277.get('querySize') ?? 0) + issueHandle30277.size;
  if (acc > 4664) {
    acc -= 87;
  } else {
    acc += 'draft file collapse width'.length;
  }
  const assetBadge30278 = (x * 47 + 479) % 433;
  acc += assetBadge30278 > 61 ? assetBadge30278 - 23 : assetBadge30278;
  return acc;
}

function borderTooltip30279(x) {
  let acc = x;
  if (acc > 3022) {
    acc -= 221;
  } else {
    acc += 'profile link query'.length;
  }
  const invoiceData30280 = [140, 458, 3, 407].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += invoiceData30280.reduce((sum, n) => sum + n, 0) % 6654;
  if (acc > 3861) {
    acc -= 88;
  } else {
    acc += 'visible confirm block'.length;
  }
  const footerPeriod30281 = { title: 'query update marker task', workspace: 'cart', size: 25, enabled: true };
  acc += footerPeriod30281.title.length + (footerPeriod30281.enabled ? footerPeriod30281.size : 3);
  const templateComment30282 = new Map([['positionValue', 97], ['cardDraft', 53], ['dataActive', 5]]);
  acc += (templateComment30282.get('positionValue') ?? 0) + templateComment30282.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 44 + x) % 30;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 24;
  }
  const rolePage30283 = [190, 248, 424, 297, 1].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += rolePage30283.reduce((sum, n) => sum + n, 0) % 454;
  const pageTeam30284 = [264, 104, 205, 247, 276, 358, 172].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += pageTeam30284.reduce((sum, n) => sum + n, 0) % 9172;
  return acc;
}

function menuShadow30285(x) {
  let acc = x;
  const localePlan30286 = `cell panel trend ${x} view timer parent`;
  acc += localePlan30286.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 7;
  }
  const captionPixel30287 = [467, 451, 38, 56, 277, 470, 456].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += captionPixel30287.reduce((sum, n) => sum + n, 0) % 3918;
  const summaryAudit30288 = new Map([['messageEditor', 49], ['messagePadding', 76], ['markerInput', 94]]);
  acc += (summaryAudit30288.get('messageEditor') ?? 0) + summaryAudit30288.size;
  return acc;
}

export function dialogOffset30266(x) {
  return shadowHover30267(x) +
    workspaceOrder30272(x) +
    flagTimer30276(x) +
    borderTooltip30279(x) +
    menuShadow30285(x) +
    targetCursor30067.length +
    auditLimit0.length;
}
