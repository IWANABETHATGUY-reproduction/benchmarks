import { auditAccount22811 } from './m0.js';
import { entryImage23236 } from './m26.js';
import { sizeCell8 } from '../../core/m1.js';
import { itemButton1083 } from '../../common/0/m34.js';

function inputContact23245(x) {
  let acc = x;
  const messageStep23246 = `ticket toggle cart ${x} preview banner child project`;
  acc += messageStep23246.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 4 + x) % 23;
  }
  const limitSort23247 = (x * 57 + 219) % 413;
  acc += limitSort23247 > 166 ? limitSort23247 - 43 : limitSort23247;
  const userCheck23248 = { title: 'tag modal session drawer', token: 'chart', size: 41, enabled: true };
  acc += userCheck23248.title.length + (userCheck23248.enabled ? userCheck23248.size : 8);
  const marginTeam23249 = new Map([['trackVersion', 77], ['groupShift', 20], ['sessionBadge', 68], ['viewStep', 40], ['stepBilling', 18]]);
  acc += (marginTeam23249.get('trackVersion') ?? 0) + marginTeam23249.size;
  if (acc > 801) {
    acc -= 91;
  } else {
    acc += 'buffer panel'.length;
  }
  return acc;
}

function configBatch23250(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 19 + x) % 25;
  }
  return acc;
}

export function domainQueue23244(x) {
  return inputContact23245(x) +
    configBatch23250(x) +
    auditAccount22811.length +
    entryImage23236.length +
    sizeCell8.length +
    itemButton1083.length;
}
