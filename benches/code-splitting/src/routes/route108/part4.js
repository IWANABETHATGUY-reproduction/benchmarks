import { noticeColor21844 } from './part5.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { addressContent21749 } from '../../features/area9/m36.js';
import { cartCategory631 } from '../../common/0/m0.js';

function rowStyle21850(x) {
  let acc = x;
  const pathSchedule21851 = { title: 'merge file detail', cart: 'cache', size: 22, enabled: false };
  acc += pathSchedule21851.title.length + (pathSchedule21851.enabled ? pathSchedule21851.size : 9);
  if (acc > 639) {
    acc -= 794;
  } else {
    acc += 'preview tag project'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 28;
  }
  const expandView21852 = (x * 84 + 576) % 107;
  acc += expandView21852 > 22 ? expandView21852 - 33 : expandView21852;
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 31;
  }
  return acc;
}

export function workspaceSelect21849(x) {
  return rowStyle21850(x) +
    noticeColor21844.length +
    domainBadge21248.length +
    addressContent21749.length +
    cartCategory631.length;
}
