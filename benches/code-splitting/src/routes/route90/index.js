import { slotVersion18674 } from './part0.js';
import { tagFlag130 } from '../../core/m8.js';
import { amountSize411 } from '../../core/m25.js';

function focusModel18686(x) {
  let acc = x;
  const parentFrame18687 = `theme ${x} color balance`;
  acc += parentFrame18687.length;
  const historyCheck18688 = new Map([['cancelCell', 63], ['dateHidden', 16], ['queueSource', 35], ['historyPath', 36]]);
  acc += (historyCheck18688.get('cancelCell') ?? 0) + historyCheck18688.size;
  try {
    acc += JSON.parse('{"user": 458}').index ?? 9;
  } catch {
    acc -= 1;
  }
  const requestHeight18689 = (x * 93 + 233) % 200;
  acc += requestHeight18689 > 44 ? requestHeight18689 - 48 : requestHeight18689;
  for (let i = 0; i < 3; i++) {
    acc += (i * 17 + x) % 23;
  }
  return acc;
}

export function searchFooter18685(x) {
  return focusModel18686(x) +
    slotVersion18674.length +
    tagFlag130.length +
    amountSize411.length;
}

export default function render(x) {
  return searchFooter18685(x);
}
