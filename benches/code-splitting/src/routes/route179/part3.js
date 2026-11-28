import { buttonExport31558 } from './part4.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { filterChart29888 } from '../../features/area14/m1.js';
import { debounceThread29931 } from '../../features/area14/m4.js';

function reviewIndex31588(x) {
  let acc = x;
  const shareLoader31589 = (x * 82 + 648) % 416;
  acc += shareLoader31589 > 151 ? shareLoader31589 - 29 : shareLoader31589;
  for (let i = 0; i < 2; i++) {
    acc += (i * 55 + x) % 30;
  }
  const captionSource31590 = `digest track cache ${x} target hover detail project user`;
  acc += captionSource31590.length;
  return acc;
}

export function paramNumber31587(x) {
  return reviewIndex31588(x) +
    buttonExport31558.length +
    dialogTooltip29882.length +
    filterChart29888.length +
    debounceThread29931.length;
}
