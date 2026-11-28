import { queryDate22236 } from './part1.js';
import { statusLabel21277 } from '../../features/area9/m2.js';
import { shiftThread21516 } from '../../features/area9/m17.js';
import { totalUpload640 } from '../../common/0/m1.js';

function rateLookup22248(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 5 + x) % 7;
  }
  const pendingFilter22249 = `support payment ${x} close commit`;
  acc += pendingFilter22249.length;
  const tooltipTimer22250 = new Map([['configDetail', 17], ['blockHidden', 29], ['pointSheet', 65], ['targetEntry', 23]]);
  acc += (tooltipTimer22250.get('configDetail') ?? 0) + tooltipTimer22250.size;
  return acc;
}

export function dialogIcon22247(x) {
  return rateLookup22248(x) +
    queryDate22236.length +
    statusLabel21277.length +
    shiftThread21516.length +
    totalUpload640.length;
}
