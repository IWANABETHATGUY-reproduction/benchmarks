import { filterChart29888 } from './m1.js';
import { dialogTooltip29882 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function lookupDebounce30109(x) {
  let acc = x;
  const sizeBadge30110 = new Map([['bufferThread', 61], ['targetColor', 47]]);
  acc += (sizeBadge30110.get('bufferThread') ?? 0) + sizeBadge30110.size;
  const supportSlot30111 = (x * 28 + 134) % 422;
  acc += supportSlot30111 > 71 ? supportSlot30111 - 5 : supportSlot30111;
  const profilePreview30112 = [431, 215, 263].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += profilePreview30112.reduce((sum, n) => sum + n, 0) % 8255;
  if (acc > 607) {
    acc -= 656;
  } else {
    acc += 'footer'.length;
  }
  if (acc > 619) {
    acc -= 808;
  } else {
    acc += 'workspace'.length;
  }
  return acc;
}

export function cardWindow30108(x) {
  return lookupDebounce30109(x) +
    filterChart29888.length +
    dialogTooltip29882.length +
    auditLimit0.length;
}
