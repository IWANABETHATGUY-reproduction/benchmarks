import { roleList13976 } from './part2.js';
import { supportCursor12434 } from '../../features/area4/m4.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function contactTrack13985(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"child": 992}').metric ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"sheet": 315}').theme ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 2577) {
    acc -= 871;
  } else {
    acc += 'ticket cluster'.length;
  }
  const indexBorder13986 = { title: 'parent active media period', link: 'view', size: 35, enabled: false };
  acc += indexBorder13986.title.length + (indexBorder13986.enabled ? indexBorder13986.size : 8);
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 34) >>> 0;
  }
  return acc;
}

export function sizeDraft13984(x) {
  return contactTrack13985(x) +
    roleList13976.length +
    supportCursor12434.length +
    groupContact12372.length +
    cartCategory631.length;
}
