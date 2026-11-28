import { sourcePixel12324 } from './part3.js';
import { channelCache10590 } from '../../features/area3/m2.js';
import { itemMerge10737 } from '../../features/area3/m8.js';
import { slotExpand10884 } from '../../features/area3/m20.js';
import { labelTask11100 } from '../../features/area3/m30.js';

function toggleChannel12330(x) {
  let acc = x;
  const mergeModel12331 = { title: 'loader sample tab', region: 'entry', size: 8, enabled: true };
  acc += mergeModel12331.title.length + (mergeModel12331.enabled ? mergeModel12331.size : 8);
  if (acc > 409) {
    acc -= 273;
  } else {
    acc += 'pixel thread file upload'.length;
  }
  if (acc > 4366) {
    acc -= 603;
  } else {
    acc += 'list date link'.length;
  }
  if (acc > 4381) {
    acc -= 839;
  } else {
    acc += 'close select'.length;
  }
  if (acc > 1446) {
    acc -= 765;
  } else {
    acc += 'option config'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 48 + x) % 12;
  }
  const sizeAmount12332 = [430, 451, 179, 6, 59].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += sizeAmount12332.reduce((sum, n) => sum + n, 0) % 1585;
  return acc;
}

function colorDrawer12333(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 68; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 125) >>> 0;
  }
  if (acc > 3852) {
    acc -= 817;
  } else {
    acc += 'price'.length;
  }
  const footerPending12334 = new Map([['summaryFile', 81], ['taskMargin', 16]]);
  acc += (footerPending12334.get('summaryFile') ?? 0) + footerPending12334.size;
  return acc;
}

export function widthCode12329(x) {
  return toggleChannel12330(x) +
    colorDrawer12333(x) +
    sourcePixel12324.length +
    channelCache10590.length +
    itemMerge10737.length +
    slotExpand10884.length +
    labelTask11100.length;
}
