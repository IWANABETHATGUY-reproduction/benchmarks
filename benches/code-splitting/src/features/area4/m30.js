import { layoutMargin119 } from '../../core/m7.js';

function commentShadow12848(x) {
  let acc = x;
  const bufferGroup12849 = [129, 263, 336, 49, 200, 389, 370].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += bufferGroup12849.reduce((sum, n) => sum + n, 0) % 6564;
  if (acc > 2928) {
    acc -= 593;
  } else {
    acc += 'billing debounce target hidden'.length;
  }
  switch (x % 4) {
    case 0: acc += 18; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  const sortInput12850 = [258, 448, 326, 431, 394, 62, 179, 8].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += sortInput12850.reduce((sum, n) => sum + n, 0) % 8181;
  for (let i = 0; i < 4; i++) {
    acc += (i * 54 + x) % 7;
  }
  switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 218) >>> 0;
  }
  return acc;
}

export function modelThread12847(x) {
  return commentShadow12848(x) +
    layoutMargin119.length;
}
