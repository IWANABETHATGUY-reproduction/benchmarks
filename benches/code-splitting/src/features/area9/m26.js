import { categoryHeight21263 } from './m1.js';
import { scheduleEditor116 } from '../../core/m6.js';
import { settingPrimary728 } from '../../common/0/m10.js';

function targetProgress21615(x) {
  let acc = x;
  const checkNotice21616 = [463, 120, 437, 264, 202, 62].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += checkNotice21616.reduce((sum, n) => sum + n, 0) % 6085;
  const periodMessage21617 = `shift store mode policy ${x} detail block buffer tag tab`;
  acc += periodMessage21617.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 71 + x) % 7;
  }
  const modeSheet21618 = [121, 391, 161, 295].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += modeSheet21618.reduce((sum, n) => sum + n, 0) % 5757;
  return acc;
}

function draftComment21619(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 64; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 141) >>> 0;
  }
  const digestCaption21620 = (x * 20 + 675) % 483;
  acc += digestCaption21620 > 195 ? digestCaption21620 - 6 : digestCaption21620;
  return acc;
}

export function roleAddress21614(x) {
  return targetProgress21615(x) +
    draftComment21619(x) +
    categoryHeight21263.length +
    scheduleEditor116.length +
    settingPrimary728.length;
}
