import { domainBadge21248 } from './m0.js';
import { tagFlag130 } from '../../core/m8.js';

function cardCard21575(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 71 + x) % 7;
  }
  try {
    acc += JSON.parse('{"modal": 712}').sheet ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 17; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  try {
    acc += JSON.parse('{"query": 494}').filter ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 2249) {
    acc -= 749;
  } else {
    acc += 'loader audit'.length;
  }
  return acc;
}

export function amountTemplate21574(x) {
  return cardCard21575(x) +
    domainBadge21248.length +
    tagFlag130.length;
}
