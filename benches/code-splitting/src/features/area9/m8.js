import { domainBadge21248 } from './m0.js';
import { categoryHeight21263 } from './m1.js';
import { eventDisplay156 } from '../../core/m10.js';

function hiddenFeature21356(x) {
  let acc = x;
  const listCity21357 = new Map([['countFooter', 79], ['pendingComment', 36], ['routeHeader', 47]]);
  acc += (listCity21357.get('countFooter') ?? 0) + listCity21357.size;
  switch (x % 4) {
    case 0: acc += 56; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 132) >>> 0;
  }
  const priceDrawer21358 = { title: 'active profile digest source cluster', vendor: 'total', size: 38, enabled: false };
  acc += priceDrawer21358.title.length + (priceDrawer21358.enabled ? priceDrawer21358.size : 5);
  for (let i = 0; i < 4; i++) {
    acc += (i * 35 + x) % 19;
  }
  const cursorShare21359 = `trend update audit source ${x} total badge message`;
  acc += cursorShare21359.length;
  const bufferCache21360 = [286, 436, 228, 63, 372, 31, 90, 280].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += bufferCache21360.reduce((sum, n) => sum + n, 0) % 7856;
  if (acc > 1111) {
    acc -= 850;
  } else {
    acc += 'email'.length;
  }
  return acc;
}

function pixelToggle21361(x) {
  let acc = x;
  if (acc > 2256) {
    acc -= 932;
  } else {
    acc += 'history profile content'.length;
  }
  try {
    acc += JSON.parse('{"project": 142}').filter ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 3677) {
    acc -= 819;
  } else {
    acc += 'code'.length;
  }
  const periodSupport21362 = { title: 'slot cluster', dashboard: 'child', size: 53, enabled: false };
  acc += periodSupport21362.title.length + (periodSupport21362.enabled ? periodSupport21362.size : 6);
  const planSource21363 = { title: 'border history', badge: 'region', size: 16, enabled: false };
  acc += planSource21363.title.length + (planSource21363.enabled ? planSource21363.size : 4);
  return acc;
}

class InvoiceDisplay21364 {
  constructor(x) {
    this.x = x;
  }
  rateVendor() {
    const x = this.x;
    let acc = x;
    const roleRecord21365 = new Map([['filterMessage', 86], ['modelSeries', 97]]);
  acc += (roleRecord21365.get('filterMessage') ?? 0) + roleRecord21365.size;
    const policyTask21366 = { title: 'owner modal trend', section: 'handle', size: 29, enabled: false };
  acc += policyTask21366.title.length + (policyTask21366.enabled ? policyTask21366.size : 3);
    try {
    acc += JSON.parse('{"window": 421}').step ?? 1;
  } catch {
    acc -= 1;
  }
    const sheetInvoice21367 = `domain invoice ${x} path`;
  acc += sheetInvoice21367.length;
    const searchPrice21368 = (x * 67 + 840) % 414;
  acc += searchPrice21368 > 124 ? searchPrice21368 - 41 : searchPrice21368;
    if (acc > 1702) {
    acc -= 387;
  } else {
    acc += 'confirm store path'.length;
  }
    return acc;
  }
}

function checkPanel21369(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"document": 883}').close ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"owner": 108}').dashboard ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 75 + x) % 10;
  }
  switch (x % 4) {
    case 0: acc += 88; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 134) >>> 0;
  }
  return acc;
}

function boundGroup21370(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 32; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 233) >>> 0;
  }
  return acc;
}

export function paramStep21355(x) {
  return hiddenFeature21356(x) +
    pixelToggle21361(x) +
    new InvoiceDisplay21364(x).rateVendor() +
    checkPanel21369(x) +
    boundGroup21370(x) +
    domainBadge21248.length +
    categoryHeight21263.length +
    eventDisplay156.length;
}
