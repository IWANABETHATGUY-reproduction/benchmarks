import { cursorToken87 } from '../../core/m5.js';
import { confirmSlot53 } from '../../core/m3.js';
import { visibleStatus1036 } from '../0/m30.js';

function draftCount1580(x) {
  let acc = x;
  const cacheRegion1581 = (x * 58 + 384) % 451;
  acc += cacheRegion1581 > 13 ? cacheRegion1581 - 24 : cacheRegion1581;
  const dateDate1582 = [100, 328, 226, 351, 192, 17, 485].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += dateDate1582.reduce((sum, n) => sum + n, 0) % 7740;
  const storeParam1583 = [2, 180, 193, 145, 448, 37, 209].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += storeParam1583.reduce((sum, n) => sum + n, 0) % 1405;
  if (acc > 3871) {
    acc -= 523;
  } else {
    acc += 'audit'.length;
  }
  return acc;
}

export function historyApply1579(x) {
  return draftCount1580(x) +
    cursorToken87.length +
    confirmSlot53.length +
    visibleStatus1036.length;
}
