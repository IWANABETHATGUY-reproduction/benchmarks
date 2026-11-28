import { cloneDeep as loCloneDeep, chunk as loChunk } from 'lodash-es';
import { updateHover266 } from '../../core/m16.js';

function tokenMargin2353(x) {
  let acc = x;
  const branchSelect2354 = new Map([['sourceMargin', 55], ['timerDomain', 50], ['periodShift', 24], ['statusPlan', 80]]);
  acc += (branchSelect2354.get('sourceMargin') ?? 0) + branchSelect2354.size;
  const clusterClose2355 = [499, 414, 166, 417].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += clusterClose2355.reduce((sum, n) => sum + n, 0) % 6773;
  const monthList2356 = { title: 'editor request period result', parent: 'label', size: 7, enabled: false };
  acc += monthList2356.title.length + (monthList2356.enabled ? monthList2356.size : 7);
  const memberCity2357 = new Map([['numberDebounce', 55], ['paramBatch', 87], ['dashboardHeader', 77], ['accountDomain', 21]]);
  acc += (memberCity2357.get('numberDebounce') ?? 0) + memberCity2357.size;
  const modeItem2358 = `format padding ${x} rule address`;
  acc += modeItem2358.length;
  return acc;
}

export function toggleFormat2352(x) {
  return tokenMargin2353(x) +
    loCloneDeep.length +
    loChunk.length +
    updateHover266.length;
}
