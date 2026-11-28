import { workspaceSelect21849 } from './part4.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { shiftThread21516 } from '../../features/area9/m17.js';
import { detailCursor762 } from '../../common/0/m12.js';

function offsetVendor21854(x) {
  let acc = x;
  if (acc > 1200) {
    acc -= 790;
  } else {
    acc += 'client source setting'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 29 + x) % 19;
  }
  const pricePrimary21855 = [208, 209, 205, 89, 78, 8, 59].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += pricePrimary21855.reduce((sum, n) => sum + n, 0) % 896;
  const offsetAction21856 = [72, 425, 364, 168, 197, 127, 192, 476].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += offsetAction21856.reduce((sum, n) => sum + n, 0) % 2020;
  const roleVersion21857 = { title: 'contact folder vendor result action column', export: 'view', size: 35, enabled: true };
  acc += roleVersion21857.title.length + (roleVersion21857.enabled ? roleVersion21857.size : 7);
  for (let i = 0; i < 3; i++) {
    acc += (i * 62 + x) % 11;
  }
  const editorTemplate21858 = [417, 103, 208, 330].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += editorTemplate21858.reduce((sum, n) => sum + n, 0) % 4915;
  return acc;
}

export function teamMode21853(x) {
  return offsetVendor21854(x) +
    workspaceSelect21849.length +
    domainBadge21248.length +
    shiftThread21516.length +
    detailCursor762.length;
}
