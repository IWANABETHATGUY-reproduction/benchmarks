import { taskQuota24627 } from '../../features/area11/m0.js';

function cardFormat25338(x) {
  let acc = x;
  const handleModel25339 = new Map([['fileMerge', 15], ['drawerEvent', 50], ['filterPoint', 56], ['mergeSpan', 46]]);
  acc += (handleModel25339.get('fileMerge') ?? 0) + handleModel25339.size;
  const progressOwner25340 = { title: 'style cache', style: 'quota', size: 5, enabled: false };
  acc += progressOwner25340.title.length + (progressOwner25340.enabled ? progressOwner25340.size : 6);
  return acc;
}

export function cursorRegion25337(x) {
  return cardFormat25338(x) +
    taskQuota24627.length;
}
