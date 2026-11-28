import { sizeCell8 } from '../../core/m1.js';
import { focusTrack388 } from '../../core/m22.js';
import { cartCategory631 } from './m0.js';

function debounceStep666(x) {
  let acc = x;
  const localeTarget667 = (x * 24 + 29) % 288;
  acc += localeTarget667 > 110 ? localeTarget667 - 26 : localeTarget667;
  if (acc > 195) {
    acc -= 954;
  } else {
    acc += 'bound select project'.length;
  }
  const fieldProgress668 = [188, 194, 244, 231, 441, 360].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += fieldProgress668.reduce((sum, n) => sum + n, 0) % 962;
  const rangeAudit669 = { title: 'export theme option page', span: 'price', size: 8, enabled: true };
  acc += rangeAudit669.title.length + (rangeAudit669.enabled ? rangeAudit669.size : 5);
  switch (x % 3) {
    case 0: acc += 34; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 156) >>> 0;
  }
  const supportDocument670 = { title: 'menu count share', tab: 'batch', size: 63, enabled: true };
  acc += supportDocument670.title.length + (supportDocument670.enabled ? supportDocument670.size : 1);
  const hiddenFilter671 = [299, 223, 4, 105, 15, 234, 324].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += hiddenFilter671.reduce((sum, n) => sum + n, 0) % 5911;
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 29;
  }
  return acc;
}

export function drawerMargin665(x) {
  return debounceStep666(x) +
    sizeCell8.length +
    focusTrack388.length +
    cartCategory631.length;
}
