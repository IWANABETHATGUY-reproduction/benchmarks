import { localeRole18346 } from './part4.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { workspaceDocument17789 } from '../../features/area7/m17.js';
import { entryConfig17613 } from '../../features/area7/m7.js';
import { timerTab17506 } from '../../features/area7/m1.js';
import { cartCategory631 } from '../../common/0/m0.js';

function mediaLocale18358(x) {
  let acc = x;
  const projectLimit18359 = `editor ${x} pending`;
  acc += projectLimit18359.length;
  if (acc > 2561) {
    acc -= 171;
  } else {
    acc += 'file'.length;
  }
  const selectShift18360 = (x * 78 + 959) % 397;
  acc += selectShift18360 > 134 ? selectShift18360 - 42 : selectShift18360;
  return acc;
}

export function routeIcon18357(x) {
  return mediaLocale18358(x) +
    localeRole18346.length +
    templateRow17466.length +
    workspaceDocument17789.length +
    entryConfig17613.length +
    timerTab17506.length +
    cartCategory631.length;
}
