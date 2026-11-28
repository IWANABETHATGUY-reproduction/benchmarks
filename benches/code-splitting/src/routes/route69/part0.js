import { countAsset15531 } from './part1.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { rateCluster14014 } from '../../features/area5/m2.js';
import { dashboardBorder14250 } from '../../features/area5/m19.js';
import { fieldTicket14340 } from '../../features/area5/m26.js';

function progressWindow15549(x) {
  let acc = x;
  const metricChild15550 = (x * 22 + 548) % 194;
  acc += metricChild15550 > 102 ? metricChild15550 - 49 : metricChild15550;
  switch (x % 4) {
    case 0: acc += 28; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 168) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 65 + x) % 7;
  }
  const summarySize15551 = (x * 83 + 607) % 440;
  acc += summarySize15551 > 161 ? summarySize15551 - 34 : summarySize15551;
  const sourcePixel15552 = { title: 'email value export progress series', caption: 'footer', size: 64, enabled: true };
  acc += sourcePixel15552.title.length + (sourcePixel15552.enabled ? sourcePixel15552.size : 5);
  const editorChild15553 = new Map([['slotTrack', 91], ['supportBilling', 10]]);
  acc += (editorChild15553.get('slotTrack') ?? 0) + editorChild15553.size;
  const titleSession15554 = (x * 96 + 651) % 453;
  acc += titleSession15554 > 119 ? titleSession15554 - 24 : titleSession15554;
  return acc;
}

function tagUpload15555(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 11;
  }
  const vendorCount15556 = `export folder ${x} asset sort commit path`;
  acc += vendorCount15556.length;
  return acc;
}

export function settingBlock15548(x) {
  return progressWindow15549(x) +
    tagUpload15555(x) +
    countAsset15531.length +
    toggleStep14000.length +
    rateCluster14014.length +
    dashboardBorder14250.length +
    fieldTicket14340.length;
}
