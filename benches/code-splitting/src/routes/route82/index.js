import { hiddenShift17324 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { eventLookup291 } from '../../core/m17.js';

function userMerge17333(x) {
  let acc = x;
  const updateMedia17334 = `draft ${x} toggle batch footer owner value`;
  acc += updateMedia17334.length;
  const closeDraft17335 = { title: 'order bound entry', trend: 'ticket', size: 56, enabled: true };
  acc += closeDraft17335.title.length + (closeDraft17335.enabled ? closeDraft17335.size : 2);
  try {
    acc += JSON.parse('{"query": 814}').message ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 1836) {
    acc -= 444;
  } else {
    acc += 'number'.length;
  }
  return acc;
}

export function deltaAddress17332(x) {
  return userMerge17333(x) +
    hiddenShift17324.length +
    sizeCell8.length +
    eventLookup291.length;
}

export default function render(x) {
  return deltaAddress17332(x);
}
