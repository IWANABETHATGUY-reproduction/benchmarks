import { cartDetail16911 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';

function paddingParam16925(x) {
  let acc = x;
  const queueCancel16926 = new Map([['limitDigest', 46], ['heightScale', 21], ['modalShadow', 2], ['reviewPoint', 50], ['quotaReport', 55]]);
  acc += (queueCancel16926.get('limitDigest') ?? 0) + queueCancel16926.size;
  const memberActive16927 = `event bound price page screen ${x} issue queue contact merge`;
  acc += memberActive16927.length;
  const layoutRoute16928 = { title: 'hidden query invoice', header: 'cluster', size: 29, enabled: true };
  acc += layoutRoute16928.title.length + (layoutRoute16928.enabled ? layoutRoute16928.size : 1);
  if (acc > 3683) {
    acc -= 765;
  } else {
    acc += 'margin score'.length;
  }
  const priceWorkspace16929 = `order folder error drawer ${x} check mode profile`;
  acc += priceWorkspace16929.length;
  return acc;
}

function pendingContext16930(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 5; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 115) >>> 0;
  }
  return acc;
}

export function projectReport16924(x) {
  return paddingParam16925(x) +
    pendingContext16930(x) +
    cartDetail16911.length +
    sizeCell8.length;
}

export default function render(x) {
  return projectReport16924(x);
}
