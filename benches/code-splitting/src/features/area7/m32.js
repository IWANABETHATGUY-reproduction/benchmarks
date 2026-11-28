import { optionEdge69 } from '../../core/m4.js';
import { assetDraft1528 } from '../../common/1/m69.js';

function indexView18073(x) {
  let acc = x;
  if (acc > 1229) {
    acc -= 372;
  } else {
    acc += 'card'.length;
  }
  if (acc > 3545) {
    acc -= 635;
  } else {
    acc += 'data summary'.length;
  }
  switch (x % 5) {
    case 0: acc += 72; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 15; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 218) >>> 0;
  }
  return acc;
}

export function deltaPage18072(x) {
  return indexView18073(x) +
    optionEdge69.length +
    assetDraft1528.length;
}
