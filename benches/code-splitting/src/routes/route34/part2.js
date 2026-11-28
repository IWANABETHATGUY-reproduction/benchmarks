import { pendingCalendar9640 } from '../../features/area2/m36.js';
import { inputWindow9558 } from '../../features/area2/m28.js';
import { positionLink8991 } from '../../features/area2/m6.js';
import { itemSlot826 } from '../../common/0/m16.js';

function itemResult10511(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 146) >>> 0;
  }
  const clusterField10512 = (x * 87 + 188) % 122;
  acc += clusterField10512 > 66 ? clusterField10512 - 45 : clusterField10512;
  const contentMember10513 = [473, 292, 42, 15, 70, 427].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += contentMember10513.reduce((sum, n) => sum + n, 0) % 1695;
  const batchMode10514 = { title: 'position handle date expand message', column: 'size', size: 44, enabled: true };
  acc += batchMode10514.title.length + (batchMode10514.enabled ? batchMode10514.size : 4);
  const uploadComment10515 = [492, 293, 467, 181, 243].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += uploadComment10515.reduce((sum, n) => sum + n, 0) % 8528;
  for (let i = 0; i < 4; i++) {
    acc += (i * 23 + x) % 27;
  }
  const groupResult10516 = [300, 82, 171, 61, 307, 224, 20].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += groupResult10516.reduce((sum, n) => sum + n, 0) % 8262;
  if (acc > 962) {
    acc -= 823;
  } else {
    acc += 'banner'.length;
  }
  switch (x % 4) {
    case 0: acc += 97; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 149) >>> 0;
  }
  return acc;
}

export function searchRule10510(x) {
  return itemResult10511(x) +
    pendingCalendar9640.length +
    inputWindow9558.length +
    positionLink8991.length +
    itemSlot826.length;
}
