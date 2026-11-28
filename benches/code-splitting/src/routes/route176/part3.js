import { indexMedia31283 } from './part4.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { routeMessage30153 } from '../../features/area14/m21.js';
import { slotPreview29969 } from '../../features/area14/m7.js';
import { anchorTooltip29939 } from '../../features/area14/m5.js';

function taskStyle31298(x) {
  let acc = x;
  const focusRegion31299 = new Map([['pathEdge', 59], ['mergeDate', 9]]);
  acc += (focusRegion31299.get('pathEdge') ?? 0) + focusRegion31299.size;
  const memberMedia31300 = `status entry feature mode sheet ${x} target buffer role folder format`;
  acc += memberMedia31300.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 34 + x) % 30;
  }
  const sectionSeries31301 = `link search share ${x} window merge`;
  acc += sectionSeries31301.length;
  return acc;
}

export function bufferSeries31297(x) {
  return taskStyle31298(x) +
    indexMedia31283.length +
    dialogTooltip29882.length +
    routeMessage30153.length +
    slotPreview29969.length +
    anchorTooltip29939.length;
}
