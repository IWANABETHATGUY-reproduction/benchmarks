import { cellPopup6714 } from './part3.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { pixelTable5687 } from '../../features/area0/m21.js';
import { supportTotal5928 } from '../../features/area0/m38.js';

function indexPosition6734(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 15; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 175) >>> 0;
  }
  const cityPeriod6735 = `report select ${x} content period source asset`;
  acc += cityPeriod6735.length;
  switch (x % 4) {
    case 0: acc += 65; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 218) >>> 0;
  }
  const scheduleRange6736 = (x * 40 + 499) % 214;
  acc += scheduleRange6736 > 28 ? scheduleRange6736 - 28 : scheduleRange6736;
  const emailProject6737 = { title: 'pending toggle member batch score popup', menu: 'span', size: 29, enabled: false };
  acc += emailProject6737.title.length + (emailProject6737.enabled ? emailProject6737.size : 4);
  return acc;
}

export function stepDebounce6733(x) {
  return indexPosition6734(x) +
    cellPopup6714.length +
    featureHistory5386.length +
    pixelTable5687.length +
    supportTotal5928.length;
}
