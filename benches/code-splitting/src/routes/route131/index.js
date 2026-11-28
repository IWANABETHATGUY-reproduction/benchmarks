import { branchUser24615 } from './part0.js';
import { calendarDate560 } from '../../core/m37.js';

function indexDisplay24624(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 75; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 216) >>> 0;
  }
  const sessionList24625 = `calendar timer list data ${x} token config page`;
  acc += sessionList24625.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 75 + x) % 15;
  }
  const pickerComment24626 = { title: 'slot link model scope status select', template: 'preview', size: 51, enabled: false };
  acc += pickerComment24626.title.length + (pickerComment24626.enabled ? pickerComment24626.size : 2);
  switch (x % 5) {
    case 0: acc += 11; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 117) >>> 0;
  }
  return acc;
}

export function windowDevice24623(x) {
  return indexDisplay24624(x) +
    branchUser24615.length +
    calendarDate560.length;
}

export default function render(x) {
  return windowDevice24623(x);
}
