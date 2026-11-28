import { toggleScore31251 } from './part1.js';
import { anchorTooltip29939 } from '../../features/area14/m5.js';
import { filterChart29888 } from '../../features/area14/m1.js';
import { positionCount2689 } from '../../common/2/m145.js';
import { optionEdge69 } from '../../core/m4.js';

class ConfirmResult31260 {
  constructor(x) {
    this.x = x;
  }
  popupToken() {
    const x = this.x;
    let acc = x;
    const borderAsset31261 = `sort request draft card ${x} focus channel badge window`;
  acc += borderAsset31261.length;
    const numberSheet31262 = `number ${x} focus`;
  acc += numberSheet31262.length;
    const listCard31263 = { title: 'workspace data handle color', upload: 'popup', size: 63, enabled: true };
  acc += listCard31263.title.length + (listCard31263.enabled ? listCard31263.size : 3);
    try {
    acc += JSON.parse('{"window": 88}').balance ?? 8;
  } catch {
    acc -= 1;
  }
    const pixelReview31264 = [45, 234, 480, 85].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += pixelReview31264.reduce((sum, n) => sum + n, 0) % 4495;
    if (acc > 4042) {
    acc -= 788;
  } else {
    acc += 'comment primary'.length;
  }
    const optionIssue31265 = { title: 'window search row audit detail code', sheet: 'child', size: 55, enabled: true };
  acc += optionIssue31265.title.length + (optionIssue31265.enabled ? optionIssue31265.size : 6);
    const windowWidth31266 = `period option check ${x} toggle thread account payment`;
  acc += windowWidth31266.length;
    return acc;
  }
}

function entryMode31267(x) {
  let acc = x;
  const popupUser31268 = (x * 92 + 373) % 142;
  acc += popupUser31268 > 169 ? popupUser31268 - 40 : popupUser31268;
  if (acc > 1428) {
    acc -= 747;
  } else {
    acc += 'quota'.length;
  }
  const cacheInput31269 = new Map([['scoreTag', 5], ['roleHover', 74]]);
  acc += (cacheInput31269.get('scoreTag') ?? 0) + cacheInput31269.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 9;
  }
  switch (x % 4) {
    case 0: acc += 99; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 185) >>> 0;
  }
  const listTrend31270 = (x * 84 + 661) % 102;
  acc += listTrend31270 > 116 ? listTrend31270 - 16 : listTrend31270;
  return acc;
}

function trendHidden31271(x) {
  let acc = x;
  const imageOption31272 = (x * 89 + 393) % 245;
  acc += imageOption31272 > 95 ? imageOption31272 - 46 : imageOption31272;
  const cityNumber31273 = [16, 242, 443, 196, 10, 327, 44].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += cityNumber31273.reduce((sum, n) => sum + n, 0) % 3765;
  switch (x % 5) {
    case 0: acc += 34; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 53) >>> 0;
  }
  const modelStream31274 = [470, 490, 80].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += modelStream31274.reduce((sum, n) => sum + n, 0) % 7060;
  switch (x % 4) {
    case 0: acc += 30; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 133) >>> 0;
  }
  return acc;
}

function confirmBadge31275(x) {
  let acc = x;
  const noticeDelta31276 = { title: 'handle summary handle token branch', search: 'row', size: 23, enabled: true };
  acc += noticeDelta31276.title.length + (noticeDelta31276.enabled ? noticeDelta31276.size : 2);
  const footerFormat31277 = new Map([['routeGroup', 49], ['progressHidden', 68], ['borderDraft', 7]]);
  acc += (footerFormat31277.get('routeGroup') ?? 0) + footerFormat31277.size;
  return acc;
}

export function itemImage31259(x) {
  return new ConfirmResult31260(x).popupToken() +
    entryMode31267(x) +
    trendHidden31271(x) +
    confirmBadge31275(x) +
    toggleScore31251.length +
    anchorTooltip29939.length +
    filterChart29888.length +
    positionCount2689.length +
    optionEdge69.length;
}
