import { featureHistory5386 } from '../../features/area0/m0.js';
import { deltaQueue5425 } from '../../features/area0/m5.js';
import { profileChart5404 } from '../../features/area0/m2.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

function entryButton7178(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 50 + x) % 20;
  }
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 241) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 9;
  }
  const expandStep7179 = new Map([['reportMedia', 88], ['addressHover', 9], ['columnPrice', 53]]);
  acc += (expandStep7179.get('reportMedia') ?? 0) + expandStep7179.size;
  const indexTrend7180 = { title: 'role series dialog city', page: 'notice', size: 33, enabled: false };
  acc += indexTrend7180.title.length + (indexTrend7180.enabled ? indexTrend7180.size : 3);
  return acc;
}

function memberAction7181(x) {
  let acc = x;
  const uploadPanel7182 = (x * 79 + 545) % 82;
  acc += uploadPanel7182 > 194 ? uploadPanel7182 - 39 : uploadPanel7182;
  const layoutPlan7183 = { title: 'shadow sort draft review', number: 'device', size: 27, enabled: true };
  acc += layoutPlan7183.title.length + (layoutPlan7183.enabled ? layoutPlan7183.size : 1);
  try {
    acc += JSON.parse('{"edge": 440}').session ?? 2;
  } catch {
    acc -= 1;
  }
  const positionVendor7184 = { title: 'cancel step progress commit', draft: 'icon', size: 17, enabled: true };
  acc += positionVendor7184.title.length + (positionVendor7184.enabled ? positionVendor7184.size : 4);
  switch (x % 4) {
    case 0: acc += 30; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 37) >>> 0;
  }
  const projectEmail7185 = new Map([['popupUpload', 25], ['visibleMetric', 92], ['stepSpan', 29], ['badgeCell', 80], ['iconCache', 7]]);
  acc += (projectEmail7185.get('popupUpload') ?? 0) + projectEmail7185.size;
  const displayPoint7186 = new Map([['sheetReport', 17], ['tableFeature', 73], ['totalScore', 48], ['threadActive', 26]]);
  acc += (displayPoint7186.get('sheetReport') ?? 0) + displayPoint7186.size;
  const draftQuery7187 = `point ${x} row`;
  acc += draftQuery7187.length;
  return acc;
}

function routeQueue7188(x) {
  let acc = x;
  const inputScore7189 = [110, 345, 87, 85, 415, 193].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += inputScore7189.reduce((sum, n) => sum + n, 0) % 5085;
  return acc;
}

export function limitShift7177(x) {
  return entryButton7178(x) +
    memberAction7181(x) +
    routeQueue7188(x) +
    featureHistory5386.length +
    deltaQueue5425.length +
    profileChart5404.length +
    buttonUpdate653.length;
}
