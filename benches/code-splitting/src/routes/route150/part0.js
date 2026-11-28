import { supportBuffer27726 } from './part1.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { userStyle26478 } from '../../features/area12/m4.js';
import { commentBound26632 } from '../../features/area12/m9.js';
import { indexSize26431 } from '../../features/area12/m1.js';

function activeUpdate27758(x) {
  let acc = x;
  if (acc > 4128) {
    acc -= 176;
  } else {
    acc += 'caption view width'.length;
  }
  const positionRecord27759 = [263, 314, 204, 465, 405, 177, 11].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += positionRecord27759.reduce((sum, n) => sum + n, 0) % 8110;
  if (acc > 1541) {
    acc -= 575;
  } else {
    acc += 'menu billing filter track'.length;
  }
  const paramApply27760 = new Map([['formatThread', 71], ['sheetContact', 13], ['listConfirm', 84]]);
  acc += (paramApply27760.get('formatThread') ?? 0) + paramApply27760.size;
  switch (x % 3) {
    case 0: acc += 84; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  const activeTeam27761 = [153, 291, 258, 62, 431, 246, 431].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += activeTeam27761.reduce((sum, n) => sum + n, 0) % 8393;
  if (acc > 2404) {
    acc -= 346;
  } else {
    acc += 'range check'.length;
  }
  const drawerView27762 = [147, 15, 267, 222, 67, 327, 142].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += drawerView27762.reduce((sum, n) => sum + n, 0) % 2456;
  return acc;
}

export function clusterCode27757(x) {
  return activeUpdate27758(x) +
    supportBuffer27726.length +
    headerQuery26418.length +
    userStyle26478.length +
    commentBound26632.length +
    indexSize26431.length;
}
