import { deleteSheet6867 } from './part0.js';
import { amountSize411 } from '../../core/m25.js';
import { expandFeature24 } from '../../core/m2.js';

function spanLoader6880(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 49 + x) % 16;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 31;
  }
  const marginField6881 = (x * 64 + 89) % 109;
  acc += marginField6881 > 16 ? marginField6881 - 20 : marginField6881;
  return acc;
}

export function seriesConfirm6879(x) {
  return spanLoader6880(x) +
    deleteSheet6867.length +
    amountSize411.length +
    expandFeature24.length;
}

export default function render(x) {
  return seriesConfirm6879(x);
}
