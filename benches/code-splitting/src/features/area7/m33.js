import { timerTab17506 } from './m1.js';
import { badgeSection416 } from '../../core/m26.js';
import { totalUpload640 } from '../../common/0/m1.js';

function cartResult18075(x) {
  let acc = x;
  const emailBilling18076 = new Map([['captionPlan', 97], ['historyPrimary', 74], ['trackTotal', 11]]);
  acc += (emailBilling18076.get('captionPlan') ?? 0) + emailBilling18076.size;
  try {
    acc += JSON.parse('{"query": 990}').toggle ?? 8;
  } catch {
    acc -= 1;
  }
  const balanceMarker18077 = { title: 'picker handle', delete: 'parent', size: 15, enabled: false };
  acc += balanceMarker18077.title.length + (balanceMarker18077.enabled ? balanceMarker18077.size : 8);
  return acc;
}

function bufferBranch18078(x) {
  let acc = x;
  const drawerMargin18079 = (x * 40 + 398) % 286;
  acc += drawerMargin18079 > 157 ? drawerMargin18079 - 10 : drawerMargin18079;
  switch (x % 4) {
    case 0: acc += 97; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  if (acc > 2822) {
    acc -= 964;
  } else {
    acc += 'row'.length;
  }
  const primaryWidth18080 = { title: 'progress title feature', screen: 'color', size: 61, enabled: false };
  acc += primaryWidth18080.title.length + (primaryWidth18080.enabled ? primaryWidth18080.size : 1);
  for (let i = 0; i < 3; i++) {
    acc += (i * 13 + x) % 8;
  }
  switch (x % 3) {
    case 0: acc += 77; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 61) >>> 0;
  }
  const rangeColumn18081 = (x * 9 + 331) % 349;
  acc += rangeColumn18081 > 187 ? rangeColumn18081 - 20 : rangeColumn18081;
  return acc;
}

export function activePreview18074(x) {
  return cartResult18075(x) +
    bufferBranch18078(x) +
    timerTab17506.length +
    badgeSection416.length +
    totalUpload640.length;
}
