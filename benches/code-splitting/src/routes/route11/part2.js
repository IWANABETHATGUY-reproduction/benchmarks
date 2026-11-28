import { searchMedia5419 } from '../../features/area0/m4.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { lookupZone5837 } from '../../features/area0/m29.js';
import { childHeader5937 } from '../../features/area0/m39.js';
import { totalUpload640 } from '../../common/0/m1.js';

function emailData7307(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 67 + x) % 11;
  }
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 205) >>> 0;
  }
  try {
    acc += JSON.parse('{"screen": 505}').pending ?? 2;
  } catch {
    acc -= 1;
  }
  const rateLocale7308 = { title: 'detail footer delta handle', bound: 'draft', size: 32, enabled: false };
  acc += rateLocale7308.title.length + (rateLocale7308.enabled ? rateLocale7308.size : 4);
  if (acc > 3028) {
    acc -= 51;
  } else {
    acc += 'report'.length;
  }
  try {
    acc += JSON.parse('{"source": 481}').member ?? 3;
  } catch {
    acc -= 1;
  }
  const roleClose7309 = (x * 25 + 878) % 314;
  acc += roleClose7309 > 42 ? roleClose7309 - 13 : roleClose7309;
  return acc;
}

export function edgeWindow7306(x) {
  return emailData7307(x) +
    searchMedia5419.length +
    featureHistory5386.length +
    lookupZone5837.length +
    childHeader5937.length +
    totalUpload640.length;
}
