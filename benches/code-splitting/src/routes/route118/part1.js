import { metricBalance22636 } from './part2.js';
import { priceColor21371 } from '../../features/area9/m9.js';
import { shiftThread21516 } from '../../features/area9/m17.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { shiftStatus21310 } from '../../features/area9/m4.js';
import { tabCategory672 } from '../../common/0/m6.js';

function pendingActive22652(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"loader": 568}').series ?? 8;
  } catch {
    acc -= 1;
  }
  const tabConfig22653 = `active thread track ${x} mode link search data share`;
  acc += tabConfig22653.length;
  switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 191) >>> 0;
  }
  const taskDebounce22654 = (x * 23 + 551) % 495;
  acc += taskDebounce22654 > 147 ? taskDebounce22654 - 20 : taskDebounce22654;
  const tokenPicker22655 = { title: 'cell sample period record delete event', span: 'cart', size: 39, enabled: false };
  acc += tokenPicker22655.title.length + (tokenPicker22655.enabled ? tokenPicker22655.size : 8);
  try {
    acc += JSON.parse('{"display": 90}').list ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 526) {
    acc -= 680;
  } else {
    acc += 'drawer mode'.length;
  }
  return acc;
}

export function sheetShift22651(x) {
  return pendingActive22652(x) +
    metricBalance22636.length +
    priceColor21371.length +
    shiftThread21516.length +
    domainBadge21248.length +
    shiftStatus21310.length +
    tabCategory672.length;
}
