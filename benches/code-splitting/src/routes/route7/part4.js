import { storeEmail6931 } from './part5.js';
import { captionLookup5553 } from '../../features/area0/m14.js';
import { searchMedia5419 } from '../../features/area0/m4.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { limitSort5862 } from '../../features/area0/m30.js';

function progressIndex6948(x) {
  let acc = x;
  const noticeStore6949 = new Map([['domainMenu', 27], ['regionSeries', 6], ['accountLink', 92], ['resultConfig', 38], ['tokenShare', 82]]);
  acc += (noticeStore6949.get('domainMenu') ?? 0) + noticeStore6949.size;
  const countMonth6950 = (x * 6 + 418) % 207;
  acc += countMonth6950 > 160 ? countMonth6950 - 19 : countMonth6950;
  const cacheSummary6951 = new Map([['sessionTooltip', 77], ['screenConfig', 36], ['tokenPeriod', 10], ['columnQuery', 17]]);
  acc += (cacheSummary6951.get('sessionTooltip') ?? 0) + cacheSummary6951.size;
  const settingRange6952 = (x * 89 + 535) % 37;
  acc += settingRange6952 > 197 ? settingRange6952 - 43 : settingRange6952;
  try {
    acc += JSON.parse('{"select": 443}').primary ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 4687) {
    acc -= 518;
  } else {
    acc += 'result param email'.length;
  }
  return acc;
}

export function windowUser6947(x) {
  return progressIndex6948(x) +
    storeEmail6931.length +
    captionLookup5553.length +
    searchMedia5419.length +
    featureHistory5386.length +
    limitSort5862.length;
}
