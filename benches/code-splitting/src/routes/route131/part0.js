import { folderAnchor24592 } from './part1.js';
import { threadStore22866 } from '../../features/area10/m4.js';
import { paddingPanel23017 } from '../../features/area10/m13.js';
import { searchNotice22856 } from '../../features/area10/m3.js';
import { ticketSort22913 } from '../../features/area10/m6.js';
import { totalUpload640 } from '../../common/0/m1.js';

function scopeValue24616(x) {
  let acc = x;
  const filterChannel24617 = new Map([['workspaceBorder', 32], ['tableWorkspace', 46]]);
  acc += (filterChannel24617.get('workspaceBorder') ?? 0) + filterChannel24617.size;
  switch (x % 4) {
    case 0: acc += 80; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 236) >>> 0;
  }
  const categoryRange24618 = new Map([['ruleData', 17], ['flagCount', 80], ['reviewIssue', 39]]);
  acc += (categoryRange24618.get('ruleData') ?? 0) + categoryRange24618.size;
  try {
    acc += JSON.parse('{"vendor": 866}').point ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 970) {
    acc -= 393;
  } else {
    acc += 'summary source file bound'.length;
  }
  try {
    acc += JSON.parse('{"locale": 790}').total ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function monthBuffer24619(x) {
  let acc = x;
  if (acc > 3357) {
    acc -= 180;
  } else {
    acc += 'billing collapse request delete'.length;
  }
  const sortAmount24620 = `span ${x} select frame`;
  acc += sortAmount24620.length;
  const inputOffset24621 = new Map([['profileVisible', 43], ['errorMarker', 43], ['searchChannel', 5]]);
  acc += (inputOffset24621.get('profileVisible') ?? 0) + inputOffset24621.size;
  const errorWorkspace24622 = (x * 57 + 663) % 191;
  acc += errorWorkspace24622 > 110 ? errorWorkspace24622 - 21 : errorWorkspace24622;
  return acc;
}

export function branchUser24615(x) {
  return scopeValue24616(x) +
    monthBuffer24619(x) +
    folderAnchor24592.length +
    threadStore22866.length +
    paddingPanel23017.length +
    searchNotice22856.length +
    ticketSort22913.length +
    totalUpload640.length;
}
