import { anchorCustomer28187 } from './part6.js';
import { userStyle26478 } from '../../features/area12/m4.js';
import { editorHeight26764 } from '../../features/area12/m21.js';
import { indexSize26431 } from '../../features/area12/m1.js';

function deviceBorder28196(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 25;
  }
  try {
    acc += JSON.parse('{"entry": 614}').parent ?? 1;
  } catch {
    acc -= 1;
  }
  const workspaceFile28197 = `parent shift ${x} digest filter banner`;
  acc += workspaceFile28197.length;
  const parentExpand28198 = `route policy ${x} label scope index`;
  acc += parentExpand28198.length;
  switch (x % 3) {
    case 0: acc += 54; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 252) >>> 0;
  }
  if (acc > 480) {
    acc -= 274;
  } else {
    acc += 'pending flag shift'.length;
  }
  return acc;
}

export function closeMargin28195(x) {
  return deviceBorder28196(x) +
    anchorCustomer28187.length +
    userStyle26478.length +
    editorHeight26764.length +
    indexSize26431.length;
}
