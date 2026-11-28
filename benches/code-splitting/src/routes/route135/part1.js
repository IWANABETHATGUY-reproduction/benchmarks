import { commitDelta25565 } from './part2.js';
import { deviceSearch25010 } from '../../features/area11/m24.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { borderTitle24922 } from '../../features/area11/m19.js';
import { dataRegion858 } from '../../common/0/m18.js';
import { contentHidden167 } from '../../core/m11.js';

function ruleNumber25597(x) {
  let acc = x;
  const groupDialog25598 = (x * 32 + 716) % 259;
  acc += groupDialog25598 > 191 ? groupDialog25598 - 36 : groupDialog25598;
  if (acc > 1465) {
    acc -= 454;
  } else {
    acc += 'total role version workspace'.length;
  }
  try {
    acc += JSON.parse('{"queue": 400}').feature ?? 4;
  } catch {
    acc -= 1;
  }
  const contentWidth25599 = (x * 33 + 688) % 210;
  acc += contentWidth25599 > 36 ? contentWidth25599 - 25 : contentWidth25599;
  switch (x % 4) {
    case 0: acc += 23; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  const commentFile25600 = `task link user ${x} report cart`;
  acc += commentFile25600.length;
  return acc;
}

class ChannelClient25601 {
  constructor(x) {
    this.x = x;
  }
  cacheResult() {
    const x = this.x;
    let acc = x;
    const checkChart25602 = `device message score select sample ${x} profile height`;
  acc += checkChart25602.length;
    acc += this.viewPolicy();
    return acc;
  }
  viewPolicy() {
    const x = this.x;
    let acc = x;
    const tokenTheme25603 = new Map([['styleTooltip', 82], ['cacheField', 53], ['planLoader', 22]]);
  acc += (tokenTheme25603.get('styleTooltip') ?? 0) + tokenTheme25603.size;
    return acc;
  }
}

export function dataPlan25596(x) {
  return ruleNumber25597(x) +
    new ChannelClient25601(x).cacheResult() +
    commitDelta25565.length +
    deviceSearch25010.length +
    taskQuota24627.length +
    borderTitle24922.length +
    dataRegion858.length +
    contentHidden167.length;
}
