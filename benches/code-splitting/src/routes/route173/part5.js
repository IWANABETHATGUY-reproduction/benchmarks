import { cityPosition31006 } from './part6.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { settingOption30200 } from '../../features/area14/m24.js';
import { anchorZone29912 } from '../../features/area14/m2.js';
import { visibleContact29962 } from '../../features/area14/m6.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

function profileStream31009(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 41 + x) % 10;
  }
  if (acc > 225) {
    acc -= 179;
  } else {
    acc += 'sheet handle check'.length;
  }
  try {
    acc += JSON.parse('{"point": 360}').position ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 21; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 84) >>> 0;
  }
  return acc;
}

export function groupDisplay31008(x) {
  return profileStream31009(x) +
    cityPosition31006.length +
    dialogTooltip29882.length +
    settingOption30200.length +
    anchorZone29912.length +
    visibleContact29962.length +
    buttonUpdate653.length;
}
