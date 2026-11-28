import { toggleView22944 } from './m8.js';
import { auditAccount22811 } from './m0.js';
import { confirmSlot53 } from '../../core/m3.js';

function auditValue23237(x) {
  let acc = x;
  const widthRow23238 = { title: 'select rate', chart: 'progress', size: 20, enabled: false };
  acc += widthRow23238.title.length + (widthRow23238.enabled ? widthRow23238.size : 9);
  try {
    acc += JSON.parse('{"span": 501}').param ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 50; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 64) >>> 0;
  }
  const widthActive23239 = `window contact action ${x} frame`;
  acc += widthActive23239.length;
  switch (x % 3) {
    case 0: acc += 37; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 170) >>> 0;
  }
  const domainSchedule23240 = [389, 427, 85].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += domainSchedule23240.reduce((sum, n) => sum + n, 0) % 7785;
  switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 7) >>> 0;
  }
  if (acc > 416) {
    acc -= 287;
  } else {
    acc += 'route'.length;
  }
  return acc;
}

function channelPopup23241(x) {
  let acc = x;
  const planBanner23242 = [278, 232, 175, 179, 210].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += planBanner23242.reduce((sum, n) => sum + n, 0) % 1431;
  switch (x % 5) {
    case 0: acc += 95; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  const modelDelta23243 = { title: 'edge thread audit expand series collapse', token: 'template', size: 46, enabled: false };
  acc += modelDelta23243.title.length + (modelDelta23243.enabled ? modelDelta23243.size : 7);
  return acc;
}

export function entryImage23236(x) {
  return auditValue23237(x) +
    channelPopup23241(x) +
    toggleView22944.length +
    auditAccount22811.length +
    confirmSlot53.length;
}
