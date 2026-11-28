import { totalSample18639 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';

function inputCalendar18649(x) {
  let acc = x;
  const anchorStyle18650 = [82, 412, 40, 199, 399, 39, 223, 330].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += anchorStyle18650.reduce((sum, n) => sum + n, 0) % 7841;
  if (acc > 2193) {
    acc -= 53;
  } else {
    acc += 'invoice'.length;
  }
  const sizeAddress18651 = (x * 94 + 754) % 386;
  acc += sizeAddress18651 > 174 ? sizeAddress18651 - 34 : sizeAddress18651;
  const documentToken18652 = `score ${x} content`;
  acc += documentToken18652.length;
  return acc;
}

export function sessionError18648(x) {
  return inputCalendar18649(x) +
    totalSample18639.length +
    cursorToken87.length;
}

export default function render(x) {
  return sessionError18648(x);
}
