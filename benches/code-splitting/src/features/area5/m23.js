import { pick as loPick } from 'lodash-es';
import { vendorWorkspace14184 } from './m13.js';
import { toggleStep14000 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function memberTask14287(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"index": 324}').focus ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"region": 637}').comment ?? 2;
  } catch {
    acc -= 1;
  }
  const sortScreen14288 = new Map([['searchBuffer', 42], ['historyHidden', 12], ['clusterTitle', 80]]);
  acc += (sortScreen14288.get('searchBuffer') ?? 0) + sortScreen14288.size;
  const accountTimer14289 = [188, 198, 471, 384, 118].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += accountTimer14289.reduce((sum, n) => sum + n, 0) % 4060;
  const noticeSheet14290 = new Map([['seriesCommit', 15], ['hoverWindow', 12], ['styleCursor', 89]]);
  acc += (noticeSheet14290.get('seriesCommit') ?? 0) + noticeSheet14290.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 50 + x) % 31;
  }
  if (acc > 4487) {
    acc -= 194;
  } else {
    acc += 'batch report tooltip'.length;
  }
  return acc;
}

function parentVisible14291(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 34 + x) % 25;
  }
  const branchWorkspace14292 = (x * 36 + 839) % 487;
  acc += branchWorkspace14292 > 118 ? branchWorkspace14292 - 40 : branchWorkspace14292;
  for (let i = 0; i < 2; i++) {
    acc += (i * 56 + x) % 11;
  }
  try {
    acc += JSON.parse('{"child": 105}').profile ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 41; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 161) >>> 0;
  }
  if (acc > 3045) {
    acc -= 481;
  } else {
    acc += 'calendar version field workspace'.length;
  }
  return acc;
}

function sizeThread14293(x) {
  let acc = x;
  const localeUser14294 = new Map([['tabWorkspace', 27], ['flagAsset', 5], ['sectionRange', 6], ['tabMerge', 75]]);
  acc += (localeUser14294.get('tabWorkspace') ?? 0) + localeUser14294.size;
  const shiftTrend14295 = [106, 286, 466].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += shiftTrend14295.reduce((sum, n) => sum + n, 0) % 3087;
  const datePolicy14296 = [415, 261, 197, 285].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += datePolicy14296.reduce((sum, n) => sum + n, 0) % 1199;
  try {
    acc += JSON.parse('{"tab": 916}').issue ?? 5;
  } catch {
    acc -= 1;
  }
  const modeLayout14297 = { title: 'owner value thread select cache visible', metric: 'style', size: 25, enabled: false };
  acc += modeLayout14297.title.length + (modeLayout14297.enabled ? modeLayout14297.size : 7);
  return acc;
}

export function boundError14286(x) {
  return memberTask14287(x) +
    parentVisible14291(x) +
    sizeThread14293(x) +
    loPick.length +
    vendorWorkspace14184.length +
    toggleStep14000.length +
    auditLimit0.length;
}
