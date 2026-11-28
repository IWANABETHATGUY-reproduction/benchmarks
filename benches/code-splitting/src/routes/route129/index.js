import { markerPixel24472 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';

function channelMargin24490(x) {
  let acc = x;
  const balanceBranch24491 = `upload ${x} search loader order`;
  acc += balanceBranch24491.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 17 + x) % 18;
  }
  const numberLimit24492 = (x * 94 + 969) % 159;
  acc += numberLimit24492 > 199 ? numberLimit24492 - 36 : numberLimit24492;
  const shadowTooltip24493 = `message support color path marker ${x} collapse`;
  acc += shadowTooltip24493.length;
  return acc;
}

export function visibleProfile24489(x) {
  return channelMargin24490(x) +
    markerPixel24472.length +
    expandFeature24.length;
}

export default function render(x) {
  return visibleProfile24489(x);
}
