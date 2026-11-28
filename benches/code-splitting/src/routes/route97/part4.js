import { shiftCalendar19911 } from './part5.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { groupQuota19479 } from '../../features/area8/m21.js';
import { valueCode19200 } from '../../features/area8/m4.js';
import { requestTooltip19213 } from '../../features/area8/m5.js';
import { totalUpload640 } from '../../common/0/m1.js';

function ruleAnchor19918(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 33 + x) % 23;
  }
  try {
    acc += JSON.parse('{"view": 356}').table ?? 4;
  } catch {
    acc -= 1;
  }
  const commentFile19919 = `layout group request ${x} ticket style amount entry merge`;
  acc += commentFile19919.length;
  const bannerAnchor19920 = (x * 8 + 259) % 122;
  acc += bannerAnchor19920 > 74 ? bannerAnchor19920 - 36 : bannerAnchor19920;
  if (acc > 2107) {
    acc -= 381;
  } else {
    acc += 'layout'.length;
  }
  try {
    acc += JSON.parse('{"span": 459}').preview ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 87; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 1) >>> 0;
  }
  return acc;
}

export function optionNumber19917(x) {
  return ruleAnchor19918(x) +
    shiftCalendar19911.length +
    optionStatus19139.length +
    groupQuota19479.length +
    valueCode19200.length +
    requestTooltip19213.length +
    totalUpload640.length;
}
