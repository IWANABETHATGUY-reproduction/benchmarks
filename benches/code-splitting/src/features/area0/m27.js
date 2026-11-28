import { chunk as loChunk, merge as loMerge, groupBy as loGroupBy } from 'lodash-es';
import { profileChart5404 } from './m2.js';
import { featureHistory5386 } from './m0.js';
import { countComment139 } from '../../core/m9.js';

function bannerLoader5813(x) {
  let acc = x;
  if (acc > 1243) {
    acc -= 735;
  } else {
    acc += 'step feature'.length;
  }
  const projectDelta5814 = `summary path email code ${x} number view`;
  acc += projectDelta5814.length;
  if (acc > 3377) {
    acc -= 179;
  } else {
    acc += 'input rate'.length;
  }
  const categoryMarker5815 = [491, 478, 386, 220, 186, 375, 71].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += categoryMarker5815.reduce((sum, n) => sum + n, 0) % 1119;
  const batchHistory5816 = [460, 191, 186].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += batchHistory5816.reduce((sum, n) => sum + n, 0) % 3873;
  const shareCluster5817 = { title: 'customer lookup toggle color client file', project: 'stream', size: 55, enabled: true };
  acc += shareCluster5817.title.length + (shareCluster5817.enabled ? shareCluster5817.size : 9);
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 24;
  }
  return acc;
}

function deltaContact5818(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 7;
  }
  const selectScope5819 = { title: 'bound ticket queue workspace', session: 'calendar', size: 10, enabled: false };
  acc += selectScope5819.title.length + (selectScope5819.enabled ? selectScope5819.size : 3);
  switch (x % 3) {
    case 0: acc += 5; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 154) >>> 0;
  }
  const querySize5820 = (x * 57 + 0) % 444;
  acc += querySize5820 > 92 ? querySize5820 - 24 : querySize5820;
  for (let i = 0; i < 2; i++) {
    acc += (i * 54 + x) % 29;
  }
  const deleteCluster5821 = (x * 44 + 733) % 57;
  acc += deleteCluster5821 > 141 ? deleteCluster5821 - 24 : deleteCluster5821;
  return acc;
}

function styleTemplate5822(x) {
  let acc = x;
  const expandTag5823 = new Map([['userOption', 39], ['actionTooltip', 37], ['parentTask', 17], ['colorConfig', 73], ['commentTrend', 76]]);
  acc += (expandTag5823.get('userOption') ?? 0) + expandTag5823.size;
  switch (x % 4) {
    case 0: acc += 72; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 14) >>> 0;
  }
  try {
    acc += JSON.parse('{"group": 203}').primary ?? 4;
  } catch {
    acc -= 1;
  }
  const imageOwner5824 = [434, 477, 132, 296].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += imageOwner5824.reduce((sum, n) => sum + n, 0) % 230;
  return acc;
}

export function scoreShare5812(x) {
  return bannerLoader5813(x) +
    deltaContact5818(x) +
    styleTemplate5822(x) +
    loChunk.length +
    loMerge.length +
    loGroupBy.length +
    profileChart5404.length +
    featureHistory5386.length +
    countComment139.length;
}
