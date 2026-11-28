import { map as rxMap } from 'rxjs';
import { cityRegion28360 } from './m6.js';
import { folderAsset587 } from '../../core/m38.js';

function edgeWidth28690(x) {
  let acc = x;
  const seriesExpand28691 = new Map([['shiftCount', 62], ['auditChart', 0], ['activePrice', 3], ['emailBadge', 21], ['ruleProfile', 48]]);
  acc += (seriesExpand28691.get('shiftCount') ?? 0) + seriesExpand28691.size;
  const windowHidden28692 = new Map([['assetData', 98], ['supportEditor', 12], ['deltaMerge', 35], ['limitChannel', 62], ['taskTitle', 43]]);
  acc += (windowHidden28692.get('assetData') ?? 0) + windowHidden28692.size;
  switch (x % 5) {
    case 0: acc += 32; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  return acc;
}

function statusBlock28693(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"tag": 568}').record ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 44 + x) % 18;
  }
  const checkClose28694 = new Map([['routeMonth', 44], ['blockCaption', 50], ['lookupPoint', 73]]);
  acc += (checkClose28694.get('routeMonth') ?? 0) + checkClose28694.size;
  if (acc > 4810) {
    acc -= 80;
  } else {
    acc += 'project workspace block format'.length;
  }
  const commentContent28695 = (x * 28 + 119) % 58;
  acc += commentContent28695 > 112 ? commentContent28695 - 25 : commentContent28695;
  const zoneRule28696 = (x * 78 + 100) % 235;
  acc += zoneRule28696 > 86 ? zoneRule28696 - 12 : zoneRule28696;
  const reviewHistory28697 = new Map([['routeFolder', 78], ['batchCancel', 18], ['versionConfig', 40], ['channelSearch', 66], ['dataRecord', 32]]);
  acc += (reviewHistory28697.get('routeFolder') ?? 0) + reviewHistory28697.size;
  try {
    acc += JSON.parse('{"payment": 745}').account ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function balanceAmount28698(x) {
  let acc = x;
  const profileCustomer28699 = `picker confirm file ${x} flag schedule input balance`;
  acc += profileCustomer28699.length;
  switch (x % 3) {
    case 0: acc += 94; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 232) >>> 0;
  }
  const paddingBatch28700 = [177, 453, 125, 444].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += paddingBatch28700.reduce((sum, n) => sum + n, 0) % 1099;
  const scopeApply28701 = [215, 494, 101, 287, 91, 121].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += scopeApply28701.reduce((sum, n) => sum + n, 0) % 6676;
  const accountTooltip28702 = new Map([['captionCount', 20], ['toggleNotice', 60], ['rangePoint', 88], ['quotaAmount', 55]]);
  acc += (accountTooltip28702.get('captionCount') ?? 0) + accountTooltip28702.size;
  return acc;
}

export function modelStep28689(x) {
  return edgeWidth28690(x) +
    statusBlock28693(x) +
    balanceAmount28698(x) +
    rxMap.length +
    cityRegion28360.length +
    folderAsset587.length;
}
