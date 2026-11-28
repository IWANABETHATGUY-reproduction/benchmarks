import { sizeRegion27854 } from './part2.js';
import { styleRequest26558 } from '../../features/area12/m7.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { userStyle26478 } from '../../features/area12/m4.js';
import { tagFlag130 } from '../../core/m8.js';

function searchEvent27871(x) {
  let acc = x;
  const flagCache27872 = new Map([['blockDraft', 36], ['displaySlot', 71]]);
  acc += (flagCache27872.get('blockDraft') ?? 0) + flagCache27872.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 6 + x) % 26;
  }
  switch (x % 4) {
    case 0: acc += 10; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 141) >>> 0;
  }
  const seriesRecord27873 = `vendor frame label email chart ${x} layout cell action upload padding`;
  acc += seriesRecord27873.length;
  const threadInvoice27874 = { title: 'loader plan', editor: 'account', size: 14, enabled: true };
  acc += threadInvoice27874.title.length + (threadInvoice27874.enabled ? threadInvoice27874.size : 1);
  const iconDigest27875 = [154, 264, 482].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += iconDigest27875.reduce((sum, n) => sum + n, 0) % 3652;
  const primaryCluster27876 = (x * 79 + 311) % 31;
  acc += primaryCluster27876 > 21 ? primaryCluster27876 - 33 : primaryCluster27876;
  const edgeBilling27877 = { title: 'editor theme layout', color: 'focus', size: 35, enabled: false };
  acc += edgeBilling27877.title.length + (edgeBilling27877.enabled ? edgeBilling27877.size : 4);
  return acc;
}

function supportColumn27878(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 59 + x) % 25;
  }
  if (acc > 2096) {
    acc -= 873;
  } else {
    acc += 'feature report header'.length;
  }
  const deleteColor27879 = (x * 80 + 370) % 344;
  acc += deleteColor27879 > 162 ? deleteColor27879 - 39 : deleteColor27879;
  return acc;
}

export function settingApply27870(x) {
  return searchEvent27871(x) +
    supportColumn27878(x) +
    sizeRegion27854.length +
    styleRequest26558.length +
    headerQuery26418.length +
    userStyle26478.length +
    tagFlag130.length;
}
