import { titleOffset7584 } from './m15.js';
import { layoutMargin119 } from '../../core/m7.js';

function hiddenLayout7973(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"number": 116}').table ?? 9;
  } catch {
    acc -= 1;
  }
  const regionTeam7974 = `color event action rule ${x} feature span caption delta rate`;
  acc += regionTeam7974.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 49 + x) % 8;
  }
  try {
    acc += JSON.parse('{"toggle": 646}').account ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"slot": 226}').range ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 2374) {
    acc -= 729;
  } else {
    acc += 'commit badge tag issue'.length;
  }
  switch (x % 5) {
    case 0: acc += 29; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 180) >>> 0;
  }
  return acc;
}

export function previewCard7972(x) {
  return hiddenLayout7973(x) +
    titleOffset7584.length +
    layoutMargin119.length;
}
