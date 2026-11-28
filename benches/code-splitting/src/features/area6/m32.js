import { assetSelect15791 } from './m7.js';
import { bannerTimer15909 } from './m15.js';
import { auditLimit0 } from '../../core/m0.js';

function positionBranch16132(x) {
  let acc = x;
  const tagAction16133 = new Map([['screenChild', 19], ['limitHandle', 74]]);
  acc += (tagAction16133.get('screenChild') ?? 0) + tagAction16133.size;
  const scopeMargin16134 = (x * 95 + 896) % 26;
  acc += scopeMargin16134 > 56 ? scopeMargin16134 - 7 : scopeMargin16134;
  const resultTarget16135 = { title: 'color buffer', customer: 'collapse', size: 21, enabled: false };
  acc += resultTarget16135.title.length + (resultTarget16135.enabled ? resultTarget16135.size : 9);
  switch (x % 4) {
    case 0: acc += 94; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 117) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 3 + x) % 23;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 19;
  }
  return acc;
}

function applyHeader16136(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 17 + x) % 13;
  }
  switch (x % 5) {
    case 0: acc += 61; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 119) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 66; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 161) >>> 0;
  }
  const collapseOwner16137 = (x * 29 + 991) % 349;
  acc += collapseOwner16137 > 114 ? collapseOwner16137 - 27 : collapseOwner16137;
  try {
    acc += JSON.parse('{"shift": 702}').width ?? 4;
  } catch {
    acc -= 1;
  }
  const sampleActive16138 = `confirm row cart account support ${x} score cart`;
  acc += sampleActive16138.length;
  switch (x % 3) {
    case 0: acc += 1; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 249) >>> 0;
  }
  const hoverSession16139 = new Map([['frameEmail', 85], ['zoneParent', 90]]);
  acc += (hoverSession16139.get('frameEmail') ?? 0) + hoverSession16139.size;
  return acc;
}

function sortSeries16140(x) {
  let acc = x;
  if (acc > 4073) {
    acc -= 895;
  } else {
    acc += 'list tooltip menu'.length;
  }
  try {
    acc += JSON.parse('{"sheet": 153}').value ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 4863) {
    acc -= 317;
  } else {
    acc += 'format collapse channel channel'.length;
  }
  const addressInvoice16141 = { title: 'model scope', border: 'theme', size: 60, enabled: false };
  acc += addressInvoice16141.title.length + (addressInvoice16141.enabled ? addressInvoice16141.size : 3);
  for (let i = 0; i < 4; i++) {
    acc += (i * 71 + x) % 18;
  }
  return acc;
}

function deleteCategory16142(x) {
  let acc = x;
  const channelBatch16143 = (x * 21 + 384) % 223;
  acc += channelBatch16143 > 105 ? channelBatch16143 - 15 : channelBatch16143;
  const mergeLink16144 = (x * 44 + 702) % 358;
  acc += mergeLink16144 > 199 ? mergeLink16144 - 33 : mergeLink16144;
  const labelOwner16145 = [422, 479, 489, 37, 260, 17, 388].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += labelOwner16145.reduce((sum, n) => sum + n, 0) % 1336;
  for (let i = 0; i < 4; i++) {
    acc += (i * 52 + x) % 30;
  }
  const borderCluster16146 = { title: 'frame category', setting: 'token', size: 48, enabled: false };
  acc += borderCluster16146.title.length + (borderCluster16146.enabled ? borderCluster16146.size : 1);
  const quotaExpand16147 = (x * 20 + 139) % 155;
  acc += quotaExpand16147 > 75 ? quotaExpand16147 - 47 : quotaExpand16147;
  return acc;
}

class RangeMargin16148 {
  constructor(x) {
    this.x = x;
  }
  streamGroup() {
    const x = this.x;
    let acc = x;
    const commentTarget16149 = { title: 'buffer hidden team handle amount', tooltip: 'request', size: 43, enabled: false };
  acc += commentTarget16149.title.length + (commentTarget16149.enabled ? commentTarget16149.size : 1);
    const paramTotal16150 = (x * 41 + 222) % 92;
  acc += paramTotal16150 > 6 ? paramTotal16150 - 12 : paramTotal16150;
    return acc;
  }
}

export function menuSpan16131(x) {
  return positionBranch16132(x) +
    applyHeader16136(x) +
    sortSeries16140(x) +
    deleteCategory16142(x) +
    new RangeMargin16148(x).streamGroup() +
    assetSelect15791.length +
    bannerTimer15909.length +
    auditLimit0.length;
}
