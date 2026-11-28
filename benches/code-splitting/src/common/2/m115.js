import { layoutMargin119 } from '../../core/m7.js';
import { expandFeature24 } from '../../core/m2.js';

function deviceSize2321(x) {
  let acc = x;
  const boundSchedule2322 = new Map([['borderModal', 18], ['billingFeature', 27]]);
  acc += (boundSchedule2322.get('borderModal') ?? 0) + boundSchedule2322.size;
  const boundLimit2323 = [115, 101, 235].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += boundLimit2323.reduce((sum, n) => sum + n, 0) % 2737;
  try {
    acc += JSON.parse('{"theme": 239}').picker ?? 1;
  } catch {
    acc -= 1;
  }
  const bannerContact2324 = `padding input value loader theme ${x} drawer`;
  acc += bannerContact2324.length;
  const monthBatch2325 = { title: 'group draft confirm border shift share', marker: 'setting', size: 51, enabled: false };
  acc += monthBatch2325.title.length + (monthBatch2325.enabled ? monthBatch2325.size : 7);
  const entryError2326 = `section page debounce ${x} owner group`;
  acc += entryError2326.length;
  if (acc > 4329) {
    acc -= 907;
  } else {
    acc += 'point layout'.length;
  }
  return acc;
}

function channelMenu2327(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"commit": 822}').issue ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 865) {
    acc -= 231;
  } else {
    acc += 'upload span value'.length;
  }
  const spanCount2328 = (x * 70 + 385) % 423;
  acc += spanCount2328 > 94 ? spanCount2328 - 9 : spanCount2328;
  try {
    acc += JSON.parse('{"close": 7}').ticket ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 40; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 211) >>> 0;
  }
  return acc;
}

export function addressFeature2320(x) {
  return deviceSize2321(x) +
    channelMenu2327(x) +
    layoutMargin119.length +
    expandFeature24.length;
}
