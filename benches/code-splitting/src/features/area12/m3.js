import { sizeCell8 } from '../../core/m1.js';

function domainPrice26462(x) {
  let acc = x;
  const timerVersion26463 = (x * 88 + 448) % 71;
  acc += timerVersion26463 > 172 ? timerVersion26463 - 41 : timerVersion26463;
  const footerLink26464 = [23, 386, 180, 459, 86, 106, 469, 295].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += footerLink26464.reduce((sum, n) => sum + n, 0) % 4370;
  try {
    acc += JSON.parse('{"trend": 826}').window ?? 9;
  } catch {
    acc -= 1;
  }
  const pathTheme26465 = (x * 53 + 425) % 203;
  acc += pathTheme26465 > 88 ? pathTheme26465 - 33 : pathTheme26465;
  const rateStep26466 = (x * 10 + 940) % 394;
  acc += rateStep26466 > 32 ? rateStep26466 - 13 : rateStep26466;
  return acc;
}

class ProgressSample26467 {
  constructor(x) {
    this.x = x;
  }
  invoiceVisible() {
    const x = this.x;
    let acc = x;
    const policyContact26468 = { title: 'category drawer progress locale pending address', table: 'audit', size: 8, enabled: true };
  acc += policyContact26468.title.length + (policyContact26468.enabled ? policyContact26468.size : 3);
    const storeCluster26469 = { title: 'tag edge data token', close: 'format', size: 59, enabled: false };
  acc += storeCluster26469.title.length + (storeCluster26469.enabled ? storeCluster26469.size : 5);
    const pickerBadge26470 = `store code report contact chart ${x} hover`;
  acc += pickerBadge26470.length;
    const customerImage26471 = `preview digest offset ${x} option document`;
  acc += customerImage26471.length;
    return acc;
  }
}

function addressPicker26472(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"display": 122}').cart ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 283) {
    acc -= 668;
  } else {
    acc += 'email rate'.length;
  }
  try {
    acc += JSON.parse('{"dashboard": 131}').range ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function tagScreen26473(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 39; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 26) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 31; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 8; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 13) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 8;
  }
  const issueAudit26474 = new Map([['folderPosition', 70], ['progressRow', 38], ['modeRegion', 82], ['selectTotal', 23], ['templateOwner', 62]]);
  acc += (issueAudit26474.get('folderPosition') ?? 0) + issueAudit26474.size;
  if (acc > 1599) {
    acc -= 626;
  } else {
    acc += 'session drawer label address'.length;
  }
  const commitDigest26475 = new Map([['countPanel', 62], ['sectionBilling', 80]]);
  acc += (commitDigest26475.get('countPanel') ?? 0) + commitDigest26475.size;
  return acc;
}

function channelMerge26476(x) {
  let acc = x;
  const parentCard26477 = (x * 90 + 842) % 465;
  acc += parentCard26477 > 80 ? parentCard26477 - 4 : parentCard26477;
  switch (x % 4) {
    case 0: acc += 28; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 240) >>> 0;
  }
  return acc;
}

export function batchTeam26461(x) {
  return domainPrice26462(x) +
    new ProgressSample26467(x).invoiceVisible() +
    addressPicker26472(x) +
    tagScreen26473(x) +
    channelMerge26476(x) +
    sizeCell8.length;
}
