import { fileTotal16943 } from './part0.js';
import { optionThread364 } from '../../core/m21.js';
import { auditLimit0 } from '../../core/m0.js';

function screenConfig16962(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 85; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 92) >>> 0;
  }
  if (acc > 4259) {
    acc -= 784;
  } else {
    acc += 'item tab slot'.length;
  }
  return acc;
}

export function taskMarker16961(x) {
  return screenConfig16962(x) +
    fileTotal16943.length +
    optionThread364.length +
    auditLimit0.length;
}

export default function render(x) {
  return taskMarker16961(x);
}
