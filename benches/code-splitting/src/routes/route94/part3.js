import { timerCard17569 } from '../../features/area7/m4.js';
import { themeAmount17527 } from '../../features/area7/m3.js';
import { timerTab17506 } from '../../features/area7/m1.js';
import { confirmShift17837 } from '../../features/area7/m21.js';
import { cartCategory631 } from '../../common/0/m0.js';

function shareField18981(x) {
  let acc = x;
  if (acc > 553) {
    acc -= 993;
  } else {
    acc += 'list digest child model'.length;
  }
  const tooltipHeight18982 = (x * 46 + 484) % 62;
  acc += tooltipHeight18982 > 192 ? tooltipHeight18982 - 27 : tooltipHeight18982;
  switch (x % 3) {
    case 0: acc += 59; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 45) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 66; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 121) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 15;
  }
  const modalNumber18983 = [227, 391, 441, 271, 184, 280, 326].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += modalNumber18983.reduce((sum, n) => sum + n, 0) % 7239;
  const pixelUser18984 = new Map([['modalField', 52], ['pickerTag', 10], ['numberSection', 17], ['childRule', 26]]);
  acc += (pixelUser18984.get('modalField') ?? 0) + pixelUser18984.size;
  return acc;
}

export function stepCount18980(x) {
  return shareField18981(x) +
    timerCard17569.length +
    themeAmount17527.length +
    timerTab17506.length +
    confirmShift17837.length +
    cartCategory631.length;
}
