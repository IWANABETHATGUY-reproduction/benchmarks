import { commentWorkspace6282 } from './part1.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { pixelTarget5471 } from '../../features/area0/m9.js';

function activeZone6307(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 62 + x) % 9;
  }
  const profileFolder6308 = { title: 'tooltip merge', sheet: 'layout', size: 61, enabled: false };
  acc += profileFolder6308.title.length + (profileFolder6308.enabled ? profileFolder6308.size : 8);
  if (acc > 4423) {
    acc -= 876;
  } else {
    acc += 'point document margin'.length;
  }
  switch (x % 5) {
    case 0: acc += 63; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 223) >>> 0;
  }
  const scalePadding6309 = new Map([['pixelCluster', 45], ['slotMedia', 78]]);
  acc += (scalePadding6309.get('pixelCluster') ?? 0) + scalePadding6309.size;
  switch (x % 5) {
    case 0: acc += 23; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 12) >>> 0;
  }
  return acc;
}

export function bannerSlot6306(x) {
  return activeZone6307(x) +
    commentWorkspace6282.length +
    featureHistory5386.length +
    metricInput5399.length +
    pixelTarget5471.length;
}
