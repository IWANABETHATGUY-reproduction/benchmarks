import { trackSection12420 } from './m3.js';
import { buttonConfig12381 } from './m1.js';
import { tagFlag130 } from '../../core/m8.js';
import { cartCategory631 } from '../../common/0/m0.js';

function linkTable12852(x) {
  let acc = x;
  const loaderDelta12853 = (x * 13 + 948) % 492;
  acc += loaderDelta12853 > 63 ? loaderDelta12853 - 27 : loaderDelta12853;
  const dataTask12854 = { title: 'window anchor', banner: 'focus', size: 10, enabled: false };
  acc += dataTask12854.title.length + (dataTask12854.enabled ? dataTask12854.size : 5);
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 23;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 75 + x) % 27;
  }
  const entryFrame12855 = `cluster pixel action ${x} progress report hidden child delta`;
  acc += entryFrame12855.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 46 + x) % 13;
  }
  const roleDrawer12856 = (x * 13 + 560) % 414;
  acc += roleDrawer12856 > 170 ? roleDrawer12856 - 44 : roleDrawer12856;
  switch (x % 5) {
    case 0: acc += 82; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 134) >>> 0;
  }
  return acc;
}

export function taskSearch12851(x) {
  return linkTable12852(x) +
    trackSection12420.length +
    buttonConfig12381.length +
    tagFlag130.length +
    cartCategory631.length;
}
