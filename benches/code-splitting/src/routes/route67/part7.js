import { slotHidden14114 } from '../../features/area5/m6.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { confirmMetric14175 } from '../../features/area5/m12.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

function styleCount15193(x) {
  let acc = x;
  if (acc > 3168) {
    acc -= 780;
  } else {
    acc += 'pending dialog'.length;
  }
  const eventScale15194 = new Map([['targetPadding', 28], ['drawerFormat', 57], ['activeShare', 93], ['assetButton', 4]]);
  acc += (eventScale15194.get('targetPadding') ?? 0) + eventScale15194.size;
  const colorSection15195 = [55, 62, 105, 426, 348, 93, 368].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += colorSection15195.reduce((sum, n) => sum + n, 0) % 8905;
  return acc;
}

function pickerTarget15196(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 53; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 161) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 89; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 128) >>> 0;
  }
  const flagWindow15197 = [357, 316, 197, 47, 439, 192].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += flagWindow15197.reduce((sum, n) => sum + n, 0) % 7814;
  return acc;
}

export function modelPath15192(x) {
  return styleCount15193(x) +
    pickerTarget15196(x) +
    slotHidden14114.length +
    toggleStep14000.length +
    sizeTeam14006.length +
    confirmMetric14175.length +
    buttonUpdate653.length;
}
