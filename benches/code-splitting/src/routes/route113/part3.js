import { amountTemplate21574 } from '../../features/area9/m21.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';
import { pickerColor21299 } from '../../features/area9/m3.js';

function contactDelta22255(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 59 + x) % 19;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 26;
  }
  const periodActive22256 = [393, 380, 440, 3, 242, 220, 5, 258].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += periodActive22256.reduce((sum, n) => sum + n, 0) % 8917;
  const confirmPosition22257 = { title: 'category loader lookup', config: 'queue', size: 38, enabled: true };
  acc += confirmPosition22257.title.length + (confirmPosition22257.enabled ? confirmPosition22257.size : 7);
  if (acc > 2154) {
    acc -= 61;
  } else {
    acc += 'handle path item'.length;
  }
  try {
    acc += JSON.parse('{"price": 966}').context ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function rowIcon22258(x) {
  let acc = x;
  const documentChannel22259 = (x * 11 + 469) % 263;
  acc += documentChannel22259 > 17 ? documentChannel22259 - 10 : documentChannel22259;
  const colorSearch22260 = { title: 'dialog column scope active mode amount', step: 'session', size: 17, enabled: false };
  acc += colorSearch22260.title.length + (colorSearch22260.enabled ? colorSearch22260.size : 8);
  const detailSupport22261 = { title: 'score tab model quota column', branch: 'badge', size: 8, enabled: false };
  acc += detailSupport22261.title.length + (detailSupport22261.enabled ? detailSupport22261.size : 3);
  const contextLabel22262 = new Map([['configUser', 72], ['eventOption', 82], ['totalOwner', 35]]);
  acc += (contextLabel22262.get('configUser') ?? 0) + contextLabel22262.size;
  return acc;
}

export function localeCode22254(x) {
  return contactDelta22255(x) +
    rowIcon22258(x) +
    amountTemplate21574.length +
    domainBadge21248.length +
    categoryHeight21263.length +
    pickerColor21299.length;
}
