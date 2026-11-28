import { dialogTooltip29882 } from './m0.js';
import { numberInput601 } from '../../core/m39.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function deltaCount30197(x) {
  let acc = x;
  const visibleTicket30198 = `entry thread ${x} amount offset handle border`;
  acc += visibleTicket30198.length;
  switch (x % 4) {
    case 0: acc += 25; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 246) >>> 0;
  }
  const rangeTotal30199 = `date client ${x} payment picker count color`;
  acc += rangeTotal30199.length;
  return acc;
}

export function tagSupport30196(x) {
  return deltaCount30197(x) +
    dialogTooltip29882.length +
    numberInput601.length +
    screenAnchor645.length;
}
