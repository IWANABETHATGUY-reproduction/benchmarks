import { pathHidden20239 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';

function linkAddress20253(x) {
  let acc = x;
  if (acc > 1214) {
    acc -= 611;
  } else {
    acc += 'team'.length;
  }
  if (acc > 2370) {
    acc -= 378;
  } else {
    acc += 'rate asset queue'.length;
  }
  const quotaLayout20254 = (x * 86 + 69) % 191;
  acc += quotaLayout20254 > 187 ? quotaLayout20254 - 24 : quotaLayout20254;
  switch (x % 5) {
    case 0: acc += 62; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 68) >>> 0;
  }
  if (acc > 1647) {
    acc -= 237;
  } else {
    acc += 'table border tag point'.length;
  }
  const indexCancel20255 = (x * 50 + 31) % 196;
  acc += indexCancel20255 > 66 ? indexCancel20255 - 9 : indexCancel20255;
  switch (x % 4) {
    case 0: acc += 50; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 243) >>> 0;
  }
  return acc;
}

export function inputCell20252(x) {
  return linkAddress20253(x) +
    pathHidden20239.length +
    sizeCell8.length;
}

export default function render(x) {
  return inputCell20252(x);
}
