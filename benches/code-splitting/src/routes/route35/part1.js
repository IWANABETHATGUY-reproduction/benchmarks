import { bannerSeries8970 } from '../../features/area2/m4.js';
import { orderIndex8939 } from '../../features/area2/m3.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { formatStyle930 } from '../../common/0/m23.js';

function cacheCart10541(x) {
  let acc = x;
  if (acc > 3317) {
    acc -= 336;
  } else {
    acc += 'model value icon'.length;
  }
  try {
    acc += JSON.parse('{"entry": 409}').region ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 18; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 238) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 14; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 231) >>> 0;
  }
  const billingTag10542 = `payment format height editor ${x} value preview`;
  acc += billingTag10542.length;
  const closeEmail10543 = { title: 'address toggle cache', preview: 'queue', size: 2, enabled: false };
  acc += closeEmail10543.title.length + (closeEmail10543.enabled ? closeEmail10543.size : 5);
  const loaderCart10544 = { title: 'media issue review config', editor: 'data', size: 47, enabled: true };
  acc += loaderCart10544.title.length + (loaderCart10544.enabled ? loaderCart10544.size : 2);
  switch (x % 3) {
    case 0: acc += 25; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 36) >>> 0;
  }
  return acc;
}

function mediaCheck10545(x) {
  let acc = x;
  const frameModal10546 = `model list section month thread ${x} workspace preview visible member`;
  acc += frameModal10546.length;
  const valueMargin10547 = { title: 'branch width category shift number', style: 'layout', size: 30, enabled: true };
  acc += valueMargin10547.title.length + (valueMargin10547.enabled ? valueMargin10547.size : 6);
  const documentBuffer10548 = `share amount template lookup series ${x} search contact color`;
  acc += documentBuffer10548.length;
  const slotHeader10549 = (x * 35 + 855) % 473;
  acc += slotHeader10549 > 80 ? slotHeader10549 - 35 : slotHeader10549;
  for (let i = 0; i < 2; i++) {
    acc += (i * 16 + x) % 24;
  }
  return acc;
}

export function eventLayout10540(x) {
  return cacheCart10541(x) +
    mediaCheck10545(x) +
    bannerSeries8970.length +
    orderIndex8939.length +
    tagStore8868.length +
    displayBound8902.length +
    formatStyle930.length;
}
