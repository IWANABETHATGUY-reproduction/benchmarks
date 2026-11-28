import { statusSelect30986 } from './part0.js';
import { countComment139 } from '../../core/m9.js';

function bannerTitle31001(x) {
  let acc = x;
  const workspaceThread31002 = (x * 32 + 10) % 80;
  acc += workspaceThread31002 > 147 ? workspaceThread31002 - 50 : workspaceThread31002;
  for (let i = 0; i < 3; i++) {
    acc += (i * 7 + x) % 9;
  }
  const workspaceDrawer31003 = (x * 16 + 325) % 246;
  acc += workspaceDrawer31003 > 94 ? workspaceDrawer31003 - 34 : workspaceDrawer31003;
  const linkPage31004 = new Map([['visibleChild', 52], ['screenContact', 26], ['footerBlock', 12]]);
  acc += (linkPage31004.get('visibleChild') ?? 0) + linkPage31004.size;
  const storeScreen31005 = { title: 'screen link preview close', handle: 'client', size: 45, enabled: false };
  acc += storeScreen31005.title.length + (storeScreen31005.enabled ? storeScreen31005.size : 5);
  switch (x % 3) {
    case 0: acc += 3; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 198) >>> 0;
  }
  return acc;
}

export function searchDevice31000(x) {
  return bannerTitle31001(x) +
    statusSelect30986.length +
    countComment139.length;
}

export default function render(x) {
  return searchDevice31000(x);
}
