import { storeDraft395 } from '../../core/m23.js';
import { auditLimit0 } from '../../core/m0.js';
import { markerCart1590 } from '../1/m74.js';

function focusOption2330(x) {
  let acc = x;
  const deleteChild2331 = [447, 454, 205, 19, 166].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += deleteChild2331.reduce((sum, n) => sum + n, 0) % 9757;
  const calendarBranch2332 = (x * 40 + 52) % 396;
  acc += calendarBranch2332 > 58 ? calendarBranch2332 - 27 : calendarBranch2332;
  switch (x % 4) {
    case 0: acc += 48; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 5) >>> 0;
  }
  const sheetValue2333 = new Map([['borderHeight', 73], ['badgeDraft', 68], ['scoreScreen', 82]]);
  acc += (sheetValue2333.get('borderHeight') ?? 0) + sheetValue2333.size;
  const routeChannel2334 = new Map([['sizeTask', 77], ['reportDigest', 45], ['pageDisplay', 96], ['queryParam', 2]]);
  acc += (routeChannel2334.get('sizeTask') ?? 0) + routeChannel2334.size;
  const visibleAsset2335 = (x * 77 + 272) % 421;
  acc += visibleAsset2335 > 122 ? visibleAsset2335 - 46 : visibleAsset2335;
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 18;
  }
  try {
    acc += JSON.parse('{"width": 743}').media ?? 8;
  } catch {
    acc -= 1;
  }
  const assetMember2336 = new Map([['rateScreen', 6], ['parentOwner', 9], ['customerTarget', 24]]);
  acc += (assetMember2336.get('rateScreen') ?? 0) + assetMember2336.size;
  return acc;
}

function paymentWorkspace2337(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"child": 50}').path ?? 2;
  } catch {
    acc -= 1;
  }
  const documentPending2338 = `project ${x} commit order`;
  acc += documentPending2338.length;
  const fieldColumn2339 = `handle domain ${x} merge check`;
  acc += fieldColumn2339.length;
  if (acc > 4230) {
    acc -= 661;
  } else {
    acc += 'chart chart title workspace'.length;
  }
  if (acc > 201) {
    acc -= 125;
  } else {
    acc += 'query'.length;
  }
  return acc;
}

function handleRequest2340(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 66; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 241) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 5 + x) % 18;
  }
  try {
    acc += JSON.parse('{"policy": 439}').cart ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 215) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 70 + x) % 27;
  }
  return acc;
}

function previewTotal2341(x) {
  let acc = x;
  const popupBadge2342 = [296, 334, 323, 299, 397, 300].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += popupBadge2342.reduce((sum, n) => sum + n, 0) % 330;
  const clientMode2343 = { title: 'edge plan schedule metric', role: 'loader', size: 21, enabled: false };
  acc += clientMode2343.title.length + (clientMode2343.enabled ? clientMode2343.size : 5);
  switch (x % 4) {
    case 0: acc += 93; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 192) >>> 0;
  }
  const popupLimit2344 = [100, 423, 342, 434, 209, 46, 480].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += popupLimit2344.reduce((sum, n) => sum + n, 0) % 3240;
  const batchPrice2345 = (x * 9 + 498) % 262;
  acc += batchPrice2345 > 69 ? batchPrice2345 - 10 : batchPrice2345;
  const visibleTicket2346 = `query version ${x} region review folder`;
  acc += visibleTicket2346.length;
  switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 181) >>> 0;
  }
  const offsetCaption2347 = (x * 16 + 104) % 434;
  acc += offsetCaption2347 > 18 ? offsetCaption2347 - 42 : offsetCaption2347;
  return acc;
}

function loaderCommit2348(x) {
  let acc = x;
  if (acc > 183) {
    acc -= 704;
  } else {
    acc += 'task icon owner'.length;
  }
  if (acc > 2592) {
    acc -= 370;
  } else {
    acc += 'order frame cart'.length;
  }
  if (acc > 3916) {
    acc -= 255;
  } else {
    acc += 'step focus trend project'.length;
  }
  return acc;
}

function accountBilling2349(x) {
  let acc = x;
  const offsetField2350 = `title message invoice confirm ${x} model screen error stream`;
  acc += offsetField2350.length;
  const quotaVersion2351 = { title: 'track email drawer', input: 'shadow', size: 54, enabled: false };
  acc += quotaVersion2351.title.length + (quotaVersion2351.enabled ? quotaVersion2351.size : 6);
  return acc;
}

export function numberRequest2329(x) {
  return focusOption2330(x) +
    paymentWorkspace2337(x) +
    handleRequest2340(x) +
    previewTotal2341(x) +
    loaderCommit2348(x) +
    accountBilling2349(x) +
    storeDraft395.length +
    auditLimit0.length +
    markerCart1590.length;
}
