import { pick as loPick, debounce as loDebounce, uniqBy as loUniqBy } from 'lodash-es';
import { cursorToken87 } from '../../core/m5.js';

function colorDate14015(x) {
  let acc = x;
  const historyAddress14016 = `status shift ${x} header`;
  acc += historyAddress14016.length;
  const entryProject14017 = new Map([['parentIcon', 79], ['sortEdge', 7]]);
  acc += (entryProject14017.get('parentIcon') ?? 0) + entryProject14017.size;
  const domainCollapse14018 = [89, 89, 77, 276, 150].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += domainCollapse14018.reduce((sum, n) => sum + n, 0) % 5876;
  return acc;
}

export function rateCluster14014(x) {
  return colorDate14015(x) +
    loPick.length +
    loDebounce.length +
    loUniqBy.length +
    cursorToken87.length;
}
