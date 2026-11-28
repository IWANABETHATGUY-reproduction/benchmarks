import { expandReport12077 } from './part3.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { searchMessage11096 } from '../../features/area3/m29.js';
import { modeBalance11176 } from '../../features/area3/m34.js';
import { pathBorder10606 } from '../../features/area3/m3.js';
import { totalUpload640 } from '../../common/0/m1.js';

function seriesPending12114(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 98; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 118) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 25 + x) % 25;
  }
  if (acc > 1190) {
    acc -= 514;
  } else {
    acc += 'display'.length;
  }
  return acc;
}

function stepOffset12115(x) {
  let acc = x;
  if (acc > 2175) {
    acc -= 528;
  } else {
    acc += 'option column'.length;
  }
  const periodVendor12116 = new Map([['summaryPoint', 69], ['panelConfig', 11], ['groupSpan', 98]]);
  acc += (periodVendor12116.get('summaryPoint') ?? 0) + periodVendor12116.size;
  if (acc > 1229) {
    acc -= 687;
  } else {
    acc += 'address'.length;
  }
  return acc;
}

function cartConfirm12117(x) {
  let acc = x;
  const panelDevice12118 = `shadow link style delete button ${x} store hover block`;
  acc += panelDevice12118.length;
  if (acc > 158) {
    acc -= 246;
  } else {
    acc += 'card window code'.length;
  }
  const bannerPixel12119 = { title: 'collapse session filter check email check', confirm: 'file', size: 54, enabled: true };
  acc += bannerPixel12119.title.length + (bannerPixel12119.enabled ? bannerPixel12119.size : 2);
  return acc;
}

export function accountSlot12113(x) {
  return seriesPending12114(x) +
    stepOffset12115(x) +
    cartConfirm12117(x) +
    expandReport12077.length +
    confirmBatch10578.length +
    searchMessage11096.length +
    modeBalance11176.length +
    pathBorder10606.length +
    totalUpload640.length;
}
