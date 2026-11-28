import { anchorZone29912 } from '../../features/area14/m2.js';
import { exportCaption30325 } from '../../features/area14/m33.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';

function limitSpan31070(x) {
  let acc = x;
  const folderDetail31071 = new Map([['modalZone', 2], ['localeWindow', 85], ['modeStep', 4], ['summaryCalendar', 56], ['formatMerge', 56]]);
  acc += (folderDetail31071.get('modalZone') ?? 0) + folderDetail31071.size;
  switch (x % 3) {
    case 0: acc += 78; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 181) >>> 0;
  }
  const pixelEdge31072 = new Map([['channelColor', 39], ['pointDisplay', 77], ['childHeight', 89], ['pendingBlock', 3], ['accountRange', 51]]);
  acc += (pixelEdge31072.get('channelColor') ?? 0) + pixelEdge31072.size;
  const workspaceEdge31073 = (x * 83 + 177) % 333;
  acc += workspaceEdge31073 > 138 ? workspaceEdge31073 - 15 : workspaceEdge31073;
  const offsetPreview31074 = new Map([['dateClose', 57], ['numberExport', 89], ['modeValue', 78]]);
  acc += (offsetPreview31074.get('dateClose') ?? 0) + offsetPreview31074.size;
  return acc;
}

export function sessionUser31069(x) {
  return limitSpan31070(x) +
    anchorZone29912.length +
    exportCaption30325.length +
    dialogTooltip29882.length;
}
