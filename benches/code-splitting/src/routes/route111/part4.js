import { memberModel22141 } from './part5.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { modalDialog21563 } from '../../features/area9/m20.js';
import { modelStore2650 } from '../../common/2/m140.js';
import { cursorToken87 } from '../../core/m5.js';

function totalProject22158(x) {
  let acc = x;
  if (acc > 4546) {
    acc -= 368;
  } else {
    acc += 'context value total context'.length;
  }
  const priceButton22159 = (x * 31 + 966) % 117;
  acc += priceButton22159 > 97 ? priceButton22159 - 18 : priceButton22159;
  const pixelIndex22160 = { title: 'config team row header', entry: 'device', size: 41, enabled: false };
  acc += pixelIndex22160.title.length + (pixelIndex22160.enabled ? pixelIndex22160.size : 1);
  const deviceChannel22161 = (x * 86 + 33) % 463;
  acc += deviceChannel22161 > 113 ? deviceChannel22161 - 18 : deviceChannel22161;
  const actionCart22162 = new Map([['assetFrame', 71], ['flagBound', 3], ['teamEditor', 66], ['periodStep', 34], ['commitSize', 20]]);
  acc += (actionCart22162.get('assetFrame') ?? 0) + actionCart22162.size;
  const cacheTotal22163 = new Map([['fileCount', 55], ['vendorFlag', 42], ['cursorReport', 50]]);
  acc += (cacheTotal22163.get('fileCount') ?? 0) + cacheTotal22163.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 11 + x) % 9;
  }
  return acc;
}

function monthBranch22164(x) {
  let acc = x;
  const lookupFlag22165 = [119, 250, 91].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += lookupFlag22165.reduce((sum, n) => sum + n, 0) % 1564;
  switch (x % 4) {
    case 0: acc += 31; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 165) >>> 0;
  }
  const tokenStatus22166 = { title: 'padding parent export page banner', label: 'rate', size: 42, enabled: false };
  acc += tokenStatus22166.title.length + (tokenStatus22166.enabled ? tokenStatus22166.size : 1);
  switch (x % 4) {
    case 0: acc += 37; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 114) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 82; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 62) >>> 0;
  }
  if (acc > 4016) {
    acc -= 851;
  } else {
    acc += 'view style'.length;
  }
  const accountCheck22167 = (x * 85 + 25) % 311;
  acc += accountCheck22167 > 179 ? accountCheck22167 - 38 : accountCheck22167;
  return acc;
}

export function colorAction22157(x) {
  return totalProject22158(x) +
    monthBranch22164(x) +
    memberModel22141.length +
    domainBadge21248.length +
    modalDialog21563.length +
    modelStore2650.length +
    cursorToken87.length;
}
