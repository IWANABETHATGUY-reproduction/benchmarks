import { anchorSummary19898 } from './part6.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { detailCursor762 } from '../../common/0/m12.js';

function sampleSort19912(x) {
  let acc = x;
  const boundDocument19913 = (x * 11 + 964) % 176;
  acc += boundDocument19913 > 85 ? boundDocument19913 - 14 : boundDocument19913;
  const modalProgress19914 = `schedule sample group thread balance ${x} tooltip chart theme screen`;
  acc += modalProgress19914.length;
  if (acc > 1717) {
    acc -= 833;
  } else {
    acc += 'email'.length;
  }
  const selectBlock19915 = [250, 279, 200, 435].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += selectBlock19915.reduce((sum, n) => sum + n, 0) % 1749;
  const valueTooltip19916 = [73, 109, 461, 314, 168, 247].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += valueTooltip19916.reduce((sum, n) => sum + n, 0) % 3301;
  for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 17;
  }
  if (acc > 3507) {
    acc -= 845;
  } else {
    acc += 'dialog delta'.length;
  }
  return acc;
}

export function shiftCalendar19911(x) {
  return sampleSort19912(x) +
    anchorSummary19898.length +
    displayThread19180.length +
    optionStatus19139.length +
    detailCursor762.length;
}
