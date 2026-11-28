import { auditLimit0 } from '../../core/m0.js';

function messagePanel26727(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"cart": 419}').ticket ?? 4;
  } catch {
    acc -= 1;
  }
  const paymentDate26728 = { title: 'hover path account', account: 'sample', size: 50, enabled: false };
  acc += paymentDate26728.title.length + (paymentDate26728.enabled ? paymentDate26728.size : 8);
  try {
    acc += JSON.parse('{"store": 803}').rule ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sortShift26729(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 245) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 12 + x) % 16;
  }
  switch (x % 3) {
    case 0: acc += 96; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 248) >>> 0;
  }
  try {
    acc += JSON.parse('{"icon": 589}').modal ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 3983) {
    acc -= 786;
  } else {
    acc += 'request token branch'.length;
  }
  return acc;
}

function numberAccount26730(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 93; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 17) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 27;
  }
  const clientDomain26731 = `digest city vendor primary ${x} client footer task progress`;
  acc += clientDomain26731.length;
  const supportScore26732 = [103, 473, 366, 498, 61].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += supportScore26732.reduce((sum, n) => sum + n, 0) % 9969;
  const frameView26733 = [298, 258, 283, 276, 410, 228].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += frameView26733.reduce((sum, n) => sum + n, 0) % 5774;
  const numberConfig26734 = { title: 'count locale visible editor menu query', thread: 'document', size: 58, enabled: true };
  acc += numberConfig26734.title.length + (numberConfig26734.enabled ? numberConfig26734.size : 2);
  try {
    acc += JSON.parse('{"position": 799}').owner ?? 7;
  } catch {
    acc -= 1;
  }
  const digestZone26735 = new Map([['branchDomain', 50], ['ruleTeam', 67], ['summaryUpdate', 24]]);
  acc += (digestZone26735.get('branchDomain') ?? 0) + digestZone26735.size;
  switch (x % 3) {
    case 0: acc += 73; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 172) >>> 0;
  }
  return acc;
}

function colorParent26736(x) {
  let acc = x;
  const settingSelect26737 = (x * 66 + 595) % 123;
  acc += settingSelect26737 > 102 ? settingSelect26737 - 47 : settingSelect26737;
  try {
    acc += JSON.parse('{"sheet": 578}').popup ?? 7;
  } catch {
    acc -= 1;
  }
  const linkCheck26738 = (x * 7 + 547) % 404;
  acc += linkCheck26738 > 35 ? linkCheck26738 - 44 : linkCheck26738;
  switch (x % 5) {
    case 0: acc += 99; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 164) >>> 0;
  }
  const requestPrice26739 = { title: 'device path task detail', code: 'collapse', size: 55, enabled: false };
  acc += requestPrice26739.title.length + (requestPrice26739.enabled ? requestPrice26739.size : 8);
  return acc;
}

function anchorHandle26740(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 11 + x) % 24;
  }
  switch (x % 3) {
    case 0: acc += 5; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  const trackPrice26741 = new Map([['lookupLink', 14], ['branchDialog', 55], ['primaryCustomer', 34]]);
  acc += (trackPrice26741.get('lookupLink') ?? 0) + trackPrice26741.size;
  try {
    acc += JSON.parse('{"image": 735}').header ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 3761) {
    acc -= 831;
  } else {
    acc += 'rule vendor query branch'.length;
  }
  return acc;
}

function captionSize26742(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 16;
  }
  try {
    acc += JSON.parse('{"buffer": 47}').domain ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"task": 359}').section ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 96; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  if (acc > 4216) {
    acc -= 52;
  } else {
    acc += 'index footer'.length;
  }
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 184) >>> 0;
  }
  if (acc > 4609) {
    acc -= 526;
  } else {
    acc += 'list'.length;
  }
  const columnModal26743 = [9, 167, 296].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += columnModal26743.reduce((sum, n) => sum + n, 0) % 6138;
  return acc;
}

export function invoiceMargin26726(x) {
  return messagePanel26727(x) +
    sortShift26729(x) +
    numberAccount26730(x) +
    colorParent26736(x) +
    anchorHandle26740(x) +
    captionSize26742(x) +
    auditLimit0.length;
}
