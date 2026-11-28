import { seriesRange5609 } from '../../features/area0/m16.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { groupSheet5463 } from '../../features/area0/m8.js';
import { modelLink5437 } from '../../features/area0/m7.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

function scopeIcon6812(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 57; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 223) >>> 0;
  }
  const paramSize6813 = [62, 93, 278, 221].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += paramSize6813.reduce((sum, n) => sum + n, 0) % 4540;
  const sampleValue6814 = new Map([['heightAmount', 57], ['bannerPopup', 56], ['windowLink', 93], ['dataContent', 57]]);
  acc += (sampleValue6814.get('heightAmount') ?? 0) + sampleValue6814.size;
  return acc;
}

function channelClose6815(x) {
  let acc = x;
  const deltaZone6816 = new Map([['noticeFrame', 25], ['entryDelete', 19], ['sessionFormat', 91]]);
  acc += (deltaZone6816.get('noticeFrame') ?? 0) + deltaZone6816.size;
  try {
    acc += JSON.parse('{"tab": 666}').report ?? 1;
  } catch {
    acc -= 1;
  }
  const rowNumber6817 = new Map([['heightSupport', 14], ['rateTotal', 71], ['tagAsset', 21]]);
  acc += (rowNumber6817.get('heightSupport') ?? 0) + rowNumber6817.size;
  const addressNumber6818 = (x * 5 + 354) % 180;
  acc += addressNumber6818 > 158 ? addressNumber6818 - 14 : addressNumber6818;
  const periodRequest6819 = [425, 24, 66, 169].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += periodRequest6819.reduce((sum, n) => sum + n, 0) % 7885;
  switch (x % 5) {
    case 0: acc += 90; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 210) >>> 0;
  }
  const groupNotice6820 = `item ${x} code caption offset`;
  acc += groupNotice6820.length;
  return acc;
}

function templateReport6821(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 58; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 193) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 74; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 116) >>> 0;
  }
  return acc;
}

export function toggleAddress6811(x) {
  return scopeIcon6812(x) +
    channelClose6815(x) +
    templateReport6821(x) +
    seriesRange5609.length +
    metricInput5399.length +
    groupSheet5463.length +
    modelLink5437.length +
    buttonUpdate653.length;
}
