import { detailZone15863 } from './m14.js';
import { optionEdge69 } from '../../core/m4.js';
import { entryMessage2525 } from '../../common/2/m129.js';

function projectScale16017(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 55 + x) % 14;
  }
  if (acc > 4420) {
    acc -= 307;
  } else {
    acc += 'calendar series customer'.length;
  }
  const fileDevice16018 = new Map([['streamAccount', 1], ['badgeMonth', 85], ['documentDocument', 23], ['sheetCursor', 42]]);
  acc += (fileDevice16018.get('streamAccount') ?? 0) + fileDevice16018.size;
  const tooltipHeight16019 = `active active ${x} range`;
  acc += tooltipHeight16019.length;
  return acc;
}

export function sampleDrawer16016(x) {
  return projectScale16017(x) +
    detailZone15863.length +
    optionEdge69.length +
    entryMessage2525.length;
}
