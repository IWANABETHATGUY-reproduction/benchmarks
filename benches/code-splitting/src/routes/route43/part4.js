import { indexPath11824 } from './part5.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { pathBorder10606 } from '../../features/area3/m3.js';
import { documentLink10783 } from '../../features/area3/m12.js';

function tagLookup11864(x) {
  let acc = x;
  const assetCaption11865 = `asset border ${x} mode share icon close`;
  acc += assetCaption11865.length;
  const dialogDate11866 = { title: 'project error parent ticket', update: 'batch', size: 42, enabled: true };
  acc += dialogDate11866.title.length + (dialogDate11866.enabled ? dialogDate11866.size : 5);
  const contactRange11867 = (x * 97 + 369) % 380;
  acc += contactRange11867 > 47 ? contactRange11867 - 7 : contactRange11867;
  switch (x % 5) {
    case 0: acc += 5; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 27; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 237) >>> 0;
  }
  return acc;
}

export function configCancel11863(x) {
  return tagLookup11864(x) +
    indexPath11824.length +
    sessionVersion10581.length +
    confirmBatch10578.length +
    pathBorder10606.length +
    documentLink10783.length;
}
