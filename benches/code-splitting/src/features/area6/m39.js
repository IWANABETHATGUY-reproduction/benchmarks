import { contextDigest16056 } from './m27.js';
import { noticeStatus15708 } from './m0.js';
import { confirmSlot53 } from '../../core/m3.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function sampleCollapse16233(x) {
  let acc = x;
  const slotStatus16234 = `pending icon color contact timer ${x} summary`;
  acc += slotStatus16234.length;
  const threadStatus16235 = (x * 46 + 159) % 437;
  acc += threadStatus16235 > 31 ? threadStatus16235 - 33 : threadStatus16235;
  const confirmTheme16236 = (x * 55 + 187) % 350;
  acc += confirmTheme16236 > 126 ? confirmTheme16236 - 17 : confirmTheme16236;
  for (let i = 0; i < 3; i++) {
    acc += (i * 59 + x) % 11;
  }
  return acc;
}

export function batchLimit16232(x) {
  return sampleCollapse16233(x) +
    contextDigest16056.length +
    noticeStatus15708.length +
    confirmSlot53.length +
    screenAnchor645.length;
}
