import { pendingDomain16286 } from './part2.js';
import { pageEmail15718 } from '../../features/area6/m1.js';
import { cacheBound15772 } from '../../features/area6/m5.js';
import { detailZone15863 } from '../../features/area6/m14.js';
import { totalUpload640 } from '../../common/0/m1.js';

class EntryWorkspace16295 {
  constructor(x) {
    this.x = x;
  }
  stepBound() {
    const x = this.x;
    let acc = x;
    const sheetPrimary16296 = [327, 266, 333, 378, 165].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += sheetPrimary16296.reduce((sum, n) => sum + n, 0) % 307;
    const shiftSize16297 = `bound feature menu ${x} expand column header ticket table`;
  acc += shiftSize16297.length;
    const stepContent16298 = [447, 6, 42, 180].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += stepContent16298.reduce((sum, n) => sum + n, 0) % 3225;
    return acc;
  }
}

function borderTemplate16299(x) {
  let acc = x;
  const planLayout16300 = [488, 399, 78, 450, 456, 500, 308, 129].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += planLayout16300.reduce((sum, n) => sum + n, 0) % 9100;
  const queuePolicy16301 = new Map([['routeVisible', 41], ['scaleEmail', 34], ['iconMonth', 1], ['flagAsset', 93], ['timerZone', 25]]);
  acc += (queuePolicy16301.get('routeVisible') ?? 0) + queuePolicy16301.size;
  if (acc > 1234) {
    acc -= 895;
  } else {
    acc += 'series editor'.length;
  }
  return acc;
}

function cardNotice16302(x) {
  let acc = x;
  const targetClose16303 = { title: 'collapse debounce', table: 'date', size: 24, enabled: false };
  acc += targetClose16303.title.length + (targetClose16303.enabled ? targetClose16303.size : 1);
  return acc;
}

export function policyBatch16294(x) {
  return new EntryWorkspace16295(x).stepBound() +
    borderTemplate16299(x) +
    cardNotice16302(x) +
    pendingDomain16286.length +
    pageEmail15718.length +
    cacheBound15772.length +
    detailZone15863.length +
    totalUpload640.length;
}
