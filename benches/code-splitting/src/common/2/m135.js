import { auditLimit0 } from '../../core/m0.js';

function domainValue2595(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"sample": 322}').status ?? 8;
  } catch {
    acc -= 1;
  }
  const configMode2596 = { title: 'size pending range content active', balance: 'button', size: 31, enabled: false };
  acc += configMode2596.title.length + (configMode2596.enabled ? configMode2596.size : 1);
  const childUpload2597 = `progress list shift team ${x} data screen ticket padding field`;
  acc += childUpload2597.length;
  if (acc > 1863) {
    acc -= 268;
  } else {
    acc += 'count'.length;
  }
  const channelFooter2598 = `upload lookup rule ${x} upload`;
  acc += channelFooter2598.length;
  if (acc > 3050) {
    acc -= 57;
  } else {
    acc += 'team list document'.length;
  }
  try {
    acc += JSON.parse('{"asset": 86}').date ?? 7;
  } catch {
    acc -= 1;
  }
  const vendorTooltip2599 = new Map([['pickerField', 86], ['formatCategory', 64], ['flagLookup', 33], ['slotCancel', 31], ['lookupNotice', 23]]);
  acc += (vendorTooltip2599.get('pickerField') ?? 0) + vendorTooltip2599.size;
  switch (x % 4) {
    case 0: acc += 67; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 236) >>> 0;
  }
  return acc;
}

function documentHandle2600(x) {
  let acc = x;
  const edgeTable2601 = (x * 61 + 595) % 423;
  acc += edgeTable2601 > 151 ? edgeTable2601 - 28 : edgeTable2601;
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 122) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 51 + x) % 31;
  }
  return acc;
}

function rowMode2602(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 61 + x) % 13;
  }
  if (acc > 1912) {
    acc -= 870;
  } else {
    acc += 'file cursor format'.length;
  }
  if (acc > 4367) {
    acc -= 733;
  } else {
    acc += 'export picker metric popup'.length;
  }
  const actionEdge2603 = new Map([['messageIcon', 75], ['anchorFrame', 59], ['windowSelect', 19], ['paymentTrack', 17], ['messageAddress', 73]]);
  acc += (actionEdge2603.get('messageIcon') ?? 0) + actionEdge2603.size;
  const collapseCustomer2604 = { title: 'panel check', content: 'close', size: 50, enabled: true };
  acc += collapseCustomer2604.title.length + (collapseCustomer2604.enabled ? collapseCustomer2604.size : 2);
  const domainSupport2605 = [370, 257, 292, 18, 465].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += domainSupport2605.reduce((sum, n) => sum + n, 0) % 9135;
  const tooltipLoader2606 = { title: 'locale expand', hidden: 'sort', size: 30, enabled: false };
  acc += tooltipLoader2606.title.length + (tooltipLoader2606.enabled ? tooltipLoader2606.size : 4);
  return acc;
}

function scaleImage2607(x) {
  let acc = x;
  const userProgress2608 = { title: 'address series scope confirm block shift', slot: 'cart', size: 18, enabled: false };
  acc += userProgress2608.title.length + (userProgress2608.enabled ? userProgress2608.size : 4);
  const cityError2609 = [421, 89, 193, 361, 163, 94].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += cityError2609.reduce((sum, n) => sum + n, 0) % 6995;
  const blockRow2610 = new Map([['layoutFolder', 36], ['workspaceLoader', 46], ['stepLookup', 1], ['auditDigest', 91], ['statusCount', 17]]);
  acc += (blockRow2610.get('layoutFolder') ?? 0) + blockRow2610.size;
  switch (x % 5) {
    case 0: acc += 53; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 213) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 72; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 243) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 42; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 44) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 16;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 27 + x) % 25;
  }
  return acc;
}

export function contentModal2594(x) {
  return domainValue2595(x) +
    documentHandle2600(x) +
    rowMode2602(x) +
    scaleImage2607(x) +
    auditLimit0.length;
}
