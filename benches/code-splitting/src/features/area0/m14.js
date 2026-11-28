import { merge as loMerge, debounce as loDebounce } from 'lodash-es';
import { optionEdge69 } from '../../core/m4.js';
import { supportFeature1107 } from '../../common/0/m36.js';

function checkHover5554(x) {
  let acc = x;
  if (acc > 4332) {
    acc -= 917;
  } else {
    acc += 'period calendar'.length;
  }
  const threadModel5555 = [286, 281, 59, 376, 347, 149, 483, 37].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += threadModel5555.reduce((sum, n) => sum + n, 0) % 107;
  if (acc > 213) {
    acc -= 417;
  } else {
    acc += 'pending mode vendor card'.length;
  }
  const buttonDomain5556 = (x * 49 + 585) % 417;
  acc += buttonDomain5556 > 181 ? buttonDomain5556 - 46 : buttonDomain5556;
  const policyFooter5557 = [290, 112, 213].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += policyFooter5557.reduce((sum, n) => sum + n, 0) % 3385;
  return acc;
}

export function captionLookup5553(x) {
  return checkHover5554(x) +
    loMerge.length +
    loDebounce.length +
    optionEdge69.length +
    supportFeature1107.length;
}
