import { slotCount6848 } from './part2.js';
import { profileChart5404 } from '../../features/area0/m2.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { periodHidden5879 } from '../../features/area0/m32.js';
import { countComment139 } from '../../core/m9.js';

function assetQuota6858(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 80; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 35) >>> 0;
  }
  const marginItem6859 = { title: 'city sample config order editor', balance: 'step', size: 30, enabled: false };
  acc += marginItem6859.title.length + (marginItem6859.enabled ? marginItem6859.size : 9);
  switch (x % 3) {
    case 0: acc += 71; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 83) >>> 0;
  }
  const closeOffset6860 = (x * 23 + 827) % 151;
  acc += closeOffset6860 > 100 ? closeOffset6860 - 48 : closeOffset6860;
  const childPoint6861 = (x * 12 + 497) % 66;
  acc += childPoint6861 > 165 ? childPoint6861 - 11 : childPoint6861;
  const fileScale6862 = new Map([['viewShift', 30], ['supportApply', 5]]);
  acc += (fileScale6862.get('viewShift') ?? 0) + fileScale6862.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 3 + x) % 22;
  }
  return acc;
}

function amountVisible6863(x) {
  let acc = x;
  const ownerShadow6864 = `height ${x} screen card`;
  acc += ownerShadow6864.length;
  const monthContact6865 = new Map([['listEdge', 18], ['indexTotal', 22]]);
  acc += (monthContact6865.get('listEdge') ?? 0) + monthContact6865.size;
  const channelCache6866 = new Map([['modeFilter', 83], ['templatePeriod', 71]]);
  acc += (channelCache6866.get('modeFilter') ?? 0) + channelCache6866.size;
  if (acc > 313) {
    acc -= 863;
  } else {
    acc += 'width expand'.length;
  }
  try {
    acc += JSON.parse('{"option": 42}').menu ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function primaryField6857(x) {
  return assetQuota6858(x) +
    amountVisible6863(x) +
    slotCount6848.length +
    profileChart5404.length +
    metricInput5399.length +
    periodHidden5879.length +
    countComment139.length;
}
