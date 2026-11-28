import { folderTrack23614 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';
import { optionThread364 } from '../../core/m21.js';

function shareWindow23636(x) {
  let acc = x;
  const resultThread23637 = new Map([['contextThread', 73], ['activeCommit', 98], ['chartComment', 81], ['lookupChart', 58]]);
  acc += (resultThread23637.get('contextThread') ?? 0) + resultThread23637.size;
  const drawerPopup23638 = `document amount balance primary vendor ${x} locale cart queue`;
  acc += drawerPopup23638.length;
  const actionMember23639 = (x * 49 + 999) % 107;
  acc += actionMember23639 > 8 ? actionMember23639 - 20 : actionMember23639;
  switch (x % 5) {
    case 0: acc += 88; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  return acc;
}

export function requestFlag23635(x) {
  return shareWindow23636(x) +
    folderTrack23614.length +
    expandFeature24.length +
    optionThread364.length;
}

export default function render(x) {
  return requestFlag23635(x);
}
