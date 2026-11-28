import { slotSession10441 } from './part0.js';
import { confirmSlot53 } from '../../core/m3.js';

function badgeNumber10448(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"digest": 519}').content ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function tooltipTitle10447(x) {
  return badgeNumber10448(x) +
    slotSession10441.length +
    confirmSlot53.length;
}

export default function render(x) {
  return tooltipTitle10447(x);
}
