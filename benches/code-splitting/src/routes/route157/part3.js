import { categoryWidth28982 } from './part4.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { loaderHandle28720 } from '../../features/area13/m27.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { imageBound1860 } from '../../common/1/m88.js';

function localeDashboard28995(x) {
  let acc = x;
  const mediaDigest28996 = new Map([['monthPrice', 8], ['modalCalendar', 68], ['configClient', 94], ['queueFlag', 39], ['visibleClose', 86]]);
  acc += (mediaDigest28996.get('monthPrice') ?? 0) + mediaDigest28996.size;
  try {
    acc += JSON.parse('{"record": 891}').billing ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function windowExpand28994(x) {
  return localeDashboard28995(x) +
    categoryWidth28982.length +
    boundDocument28260.length +
    loaderHandle28720.length +
    badgeContact28307.length +
    imageBound1860.length;
}
