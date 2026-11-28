import { imageSource26144 } from './part1.js';
import { editorPending25073 } from '../../features/area11/m30.js';
import { noticeUpdate24639 } from '../../features/area11/m1.js';
import { spanCalendar25040 } from '../../features/area11/m26.js';
import { tagFlag130 } from '../../core/m8.js';

function categoryAction26158(x) {
  let acc = x;
  const pointChart26159 = `menu path block ${x} hover config stream number`;
  acc += pointChart26159.length;
  switch (x % 4) {
    case 0: acc += 72; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  const memberDomain26160 = `balance scope ${x} input policy`;
  acc += memberDomain26160.length;
  switch (x % 5) {
    case 0: acc += 1; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 52 + x) % 20;
  }
  const scoreSort26161 = new Map([['boundMember', 72], ['scoreInvoice', 7], ['debounceImage', 5]]);
  acc += (scoreSort26161.get('boundMember') ?? 0) + scoreSort26161.size;
  return acc;
}

export function cellDate26157(x) {
  return categoryAction26158(x) +
    imageSource26144.length +
    editorPending25073.length +
    noticeUpdate24639.length +
    spanCalendar25040.length +
    tagFlag130.length;
}
