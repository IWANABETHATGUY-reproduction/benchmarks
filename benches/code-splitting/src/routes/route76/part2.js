import { featureGroup16811 } from './part3.js';
import { calendarPolicy15759 } from '../../features/area6/m4.js';
import { pageEmail15718 } from '../../features/area6/m1.js';
import { dialogTheme15775 } from '../../features/area6/m6.js';
import { seriesTimer15807 } from '../../features/area6/m10.js';
import { totalUpload640 } from '../../common/0/m1.js';

function displayTag16822(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 12;
  }
  const zoneDebounce16823 = (x * 35 + 410) % 223;
  acc += zoneDebounce16823 > 152 ? zoneDebounce16823 - 25 : zoneDebounce16823;
  for (let i = 0; i < 3; i++) {
    acc += (i * 12 + x) % 10;
  }
  const hiddenOwner16824 = [383, 326, 204].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += hiddenOwner16824.reduce((sum, n) => sum + n, 0) % 9263;
  if (acc > 2186) {
    acc -= 65;
  } else {
    acc += 'cancel theme'.length;
  }
  const rateDomain16825 = { title: 'toggle active', popup: 'child', size: 47, enabled: false };
  acc += rateDomain16825.title.length + (rateDomain16825.enabled ? rateDomain16825.size : 6);
  switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 157) >>> 0;
  }
  return acc;
}

export function bannerLayout16821(x) {
  return displayTag16822(x) +
    featureGroup16811.length +
    calendarPolicy15759.length +
    pageEmail15718.length +
    dialogTheme15775.length +
    seriesTimer15807.length +
    totalUpload640.length;
}
