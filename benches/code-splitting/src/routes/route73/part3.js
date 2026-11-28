import { amountLookup16315 } from './part4.js';
import { bannerTimer15909 } from '../../features/area6/m15.js';
import { buttonDelta15929 } from '../../features/area6/m18.js';
import { cacheBound15772 } from '../../features/area6/m5.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function tableStatus16343(x) {
  let acc = x;
  const cancelView16344 = new Map([['loaderTag', 56], ['mergeScreen', 23]]);
  acc += (cancelView16344.get('loaderTag') ?? 0) + cancelView16344.size;
  const entryPeriod16345 = { title: 'visible loader folder', share: 'stream', size: 15, enabled: true };
  acc += entryPeriod16345.title.length + (entryPeriod16345.enabled ? entryPeriod16345.size : 3);
  const positionHeader16346 = new Map([['commitSchedule', 64], ['scheduleSummary', 47], ['cardTag', 36]]);
  acc += (positionHeader16346.get('commitSchedule') ?? 0) + positionHeader16346.size;
  const userPopup16347 = { title: 'schedule support result', point: 'team', size: 48, enabled: true };
  acc += userPopup16347.title.length + (userPopup16347.enabled ? userPopup16347.size : 4);
  const versionPlan16348 = `primary search token ${x} tab screen preview tab billing`;
  acc += versionPlan16348.length;
  try {
    acc += JSON.parse('{"month": 702}').workspace ?? 1;
  } catch {
    acc -= 1;
  }
  const modelShift16349 = new Map([['filterCollapse', 10], ['selectPath', 60]]);
  acc += (modelShift16349.get('filterCollapse') ?? 0) + modelShift16349.size;
  return acc;
}

export function layoutIndex16342(x) {
  return tableStatus16343(x) +
    amountLookup16315.length +
    bannerTimer15909.length +
    buttonDelta15929.length +
    cacheBound15772.length +
    noticeStatus15708.length +
    cartCategory631.length;
}
