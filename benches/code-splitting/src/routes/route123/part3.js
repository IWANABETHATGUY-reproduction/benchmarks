import { scoreMember23738 } from './part4.js';
import { viewSeries22849 } from '../../features/area10/m2.js';
import { toggleView22944 } from '../../features/area10/m8.js';
import { threadStore22866 } from '../../features/area10/m4.js';
import { confirmSlot53 } from '../../core/m3.js';

function ticketOffset23807(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 50; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 125) >>> 0;
  }
  const slotTooltip23808 = (x * 61 + 495) % 416;
  acc += slotTooltip23808 > 41 ? slotTooltip23808 - 25 : slotTooltip23808;
  try {
    acc += JSON.parse('{"code": 233}').row ?? 2;
  } catch {
    acc -= 1;
  }
  const scopePadding23809 = `calendar row calendar code invoice ${x} header toggle caption row group`;
  acc += scopePadding23809.length;
  if (acc > 338) {
    acc -= 743;
  } else {
    acc += 'size'.length;
  }
  const uploadActive23810 = (x * 46 + 89) % 345;
  acc += uploadActive23810 > 67 ? uploadActive23810 - 14 : uploadActive23810;
  for (let i = 0; i < 2; i++) {
    acc += (i * 76 + x) % 26;
  }
  const heightPadding23811 = { title: 'template export layout share', period: 'toggle', size: 38, enabled: true };
  acc += heightPadding23811.title.length + (heightPadding23811.enabled ? heightPadding23811.size : 9);
  return acc;
}

function periodDetail23812(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 11;
  }
  const modalGroup23813 = (x * 57 + 250) % 101;
  acc += modalGroup23813 > 169 ? modalGroup23813 - 6 : modalGroup23813;
  switch (x % 5) {
    case 0: acc += 72; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 121) >>> 0;
  }
  return acc;
}

export function channelQueue23806(x) {
  return ticketOffset23807(x) +
    periodDetail23812(x) +
    scoreMember23738.length +
    viewSeries22849.length +
    toggleView22944.length +
    threadStore22866.length +
    confirmSlot53.length;
}
