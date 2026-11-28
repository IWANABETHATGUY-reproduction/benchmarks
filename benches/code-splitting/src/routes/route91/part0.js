import { slotIcon18741 } from './part1.js';
import { themeAmount17527 } from '../../features/area7/m3.js';
import { spanImage17584 } from '../../features/area7/m5.js';
import { seriesDialog18133 } from '../../features/area7/m39.js';

function pointDigest18759(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 37) >>> 0;
  }
  const requestScore18760 = `task cursor ${x} modal size progress calendar merge`;
  acc += requestScore18760.length;
  const rowLabel18761 = `size link message ${x} store`;
  acc += rowLabel18761.length;
  const zoneParent18762 = { title: 'task input chart scale calendar button', loader: 'tag', size: 50, enabled: false };
  acc += zoneParent18762.title.length + (zoneParent18762.enabled ? zoneParent18762.size : 9);
  const groupEditor18763 = `content page ${x} request modal month`;
  acc += groupEditor18763.length;
  const actionNumber18764 = { title: 'setting issue cursor', child: 'draft', size: 52, enabled: false };
  acc += actionNumber18764.title.length + (actionNumber18764.enabled ? actionNumber18764.size : 9);
  return acc;
}

function folderPath18765(x) {
  let acc = x;
  const roleImage18766 = (x * 68 + 758) % 328;
  acc += roleImage18766 > 62 ? roleImage18766 - 35 : roleImage18766;
  return acc;
}

export function targetContact18758(x) {
  return pointDigest18759(x) +
    folderPath18765(x) +
    slotIcon18741.length +
    themeAmount17527.length +
    spanImage17584.length +
    seriesDialog18133.length;
}
