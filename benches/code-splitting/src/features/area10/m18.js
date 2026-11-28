import { debounce as loDebounce, uniqBy as loUniqBy, sortBy as loSortBy } from 'lodash-es';
import { auditAccount22811 } from './m0.js';
import { tagFlag130 } from '../../core/m8.js';
import { tabCategory672 } from '../../common/0/m6.js';

function flagButton23120(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 22;
  }
  switch (x % 5) {
    case 0: acc += 26; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 59) >>> 0;
  }
  try {
    acc += JSON.parse('{"notice": 986}').hover ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function linkNotice23121(x) {
  let acc = x;
  const expandNumber23122 = (x * 40 + 738) % 198;
  acc += expandNumber23122 > 107 ? expandNumber23122 - 40 : expandNumber23122;
  return acc;
}

export function pickerParent23119(x) {
  return flagButton23120(x) +
    linkNotice23121(x) +
    loDebounce.length +
    loUniqBy.length +
    loSortBy.length +
    auditAccount22811.length +
    tagFlag130.length +
    tabCategory672.length;
}
