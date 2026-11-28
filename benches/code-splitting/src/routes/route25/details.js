import { displayBound8902 } from '../../features/area2/m1.js';
import { orderIndex8939 } from '../../features/area2/m3.js';
import { tagStore8868 } from '../../features/area2/m0.js';

function modeImage9886(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 65 + x) % 23;
  }
  const visibleImage9887 = new Map([['contentMessage', 41], ['tagEditor', 52], ['checkSource', 14]]);
  acc += (visibleImage9887.get('contentMessage') ?? 0) + visibleImage9887.size;
  switch (x % 5) {
    case 0: acc += 12; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 192) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 61 + x) % 24;
  }
  return acc;
}

function deviceWorkspace9888(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 26;
  }
  const folderScope9889 = `width export ${x} check total menu trend digest`;
  acc += folderScope9889.length;
  return acc;
}

export function paymentNotice9885(x) {
  return modeImage9886(x) +
    deviceWorkspace9888(x) +
    displayBound8902.length +
    orderIndex8939.length +
    tagStore8868.length;
}
