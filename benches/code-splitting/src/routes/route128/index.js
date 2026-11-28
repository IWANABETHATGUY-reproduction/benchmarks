import { indexLink24394 } from './part0.js';
import { amountSize411 } from '../../core/m25.js';

function hoverEdge24414(x) {
  let acc = x;
  const resultLookup24415 = (x * 30 + 701) % 427;
  acc += resultLookup24415 > 88 ? resultLookup24415 - 27 : resultLookup24415;
  for (let i = 0; i < 4; i++) {
    acc += (i * 34 + x) % 29;
  }
  return acc;
}

export function contextMerge24413(x) {
  return hoverEdge24414(x) +
    indexLink24394.length +
    amountSize411.length;
}

export default function render(x) {
  return contextMerge24413(x);
}
