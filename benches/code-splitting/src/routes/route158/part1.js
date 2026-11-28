import { pointQuery28298 } from '../../features/area13/m1.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { optionStyle2048 } from '../../common/2/m101.js';

function eventLabel29053(x) {
  let acc = x;
  const cursorTotal29054 = `margin ${x} shift store upload cluster position`;
  acc += cursorTotal29054.length;
  if (acc > 4307) {
    acc -= 835;
  } else {
    acc += 'event shift token city'.length;
  }
  const taskBatch29055 = { title: 'position primary focus owner message collapse', span: 'rule', size: 38, enabled: true };
  acc += taskBatch29055.title.length + (taskBatch29055.enabled ? taskBatch29055.size : 9);
  try {
    acc += JSON.parse('{"active": 208}').upload ?? 2;
  } catch {
    acc -= 1;
  }
  const sessionLabel29056 = [322, 310, 288, 187, 253, 398, 466, 38].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += sessionLabel29056.reduce((sum, n) => sum + n, 0) % 3606;
  const orderData29057 = `cart buffer dialog commit ${x} frame tooltip shift sample`;
  acc += orderData29057.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 11 + x) % 30;
  }
  switch (x % 3) {
    case 0: acc += 12; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 228) >>> 0;
  }
  return acc;
}

function positionFlag29058(x) {
  let acc = x;
  const drawerSort29059 = `handle ${x} customer`;
  acc += drawerSort29059.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 23 + x) % 26;
  }
  switch (x % 4) {
    case 0: acc += 91; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 105) >>> 0;
  }
  return acc;
}

function drawerCluster29060(x) {
  let acc = x;
  const cardPage29061 = { title: 'close month scale path frame handle', entry: 'path', size: 62, enabled: true };
  acc += cardPage29061.title.length + (cardPage29061.enabled ? cardPage29061.size : 8);
  return acc;
}

export function calendarSupport29052(x) {
  return eventLabel29053(x) +
    positionFlag29058(x) +
    drawerCluster29060(x) +
    pointQuery28298.length +
    boundDocument28260.length +
    optionStyle2048.length;
}
