import { trendPosition12447 } from '../../features/area4/m5.js';
import { trackSection12420 } from '../../features/area4/m3.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { eventLookup291 } from '../../core/m17.js';

function detailTrack13115(x) {
  let acc = x;
  const cartValue13116 = (x * 85 + 841) % 175;
  acc += cartValue13116 > 147 ? cartValue13116 - 1 : cartValue13116;
  const limitEvent13117 = new Map([['shadowSource', 18], ['metricBound', 46], ['batchActive', 50], ['orderWindow', 25], ['dialogGroup', 51]]);
  acc += (limitEvent13117.get('shadowSource') ?? 0) + limitEvent13117.size;
  const summaryCancel13118 = [48, 89, 344, 136, 474, 112].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += summaryCancel13118.reduce((sum, n) => sum + n, 0) % 3439;
  if (acc > 4209) {
    acc -= 418;
  } else {
    acc += 'width'.length;
  }
  const scoreZone13119 = { title: 'editor share collapse', span: 'session', size: 19, enabled: false };
  acc += scoreZone13119.title.length + (scoreZone13119.enabled ? scoreZone13119.size : 5);
  return acc;
}

function stepShift13120(x) {
  let acc = x;
  const reportFeature13121 = new Map([['threadDigest', 25], ['recordQuery', 64], ['totalValue', 39], ['columnAddress', 37], ['ratePixel', 46]]);
  acc += (reportFeature13121.get('threadDigest') ?? 0) + reportFeature13121.size;
  switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 191) >>> 0;
  }
  const contactThread13122 = (x * 64 + 420) % 363;
  acc += contactThread13122 > 156 ? contactThread13122 - 47 : contactThread13122;
  switch (x % 3) {
    case 0: acc += 22; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 141) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 21 + x) % 16;
  }
  return acc;
}

function rangeVisible13123(x) {
  let acc = x;
  if (acc > 1795) {
    acc -= 533;
  } else {
    acc += 'delta'.length;
  }
  return acc;
}

export function dataDelete13114(x) {
  return detailTrack13115(x) +
    stepShift13120(x) +
    rangeVisible13123(x) +
    trendPosition12447.length +
    trackSection12420.length +
    cartCategory631.length +
    eventLookup291.length;
}
