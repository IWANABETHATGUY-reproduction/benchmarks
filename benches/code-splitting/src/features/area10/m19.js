import { auditAccount22811 } from './m0.js';
import { uploadPayment22836 } from './m1.js';
import { routeMerge531 } from '../../core/m34.js';

class TooltipCluster23124 {
  constructor(x) {
    this.x = x;
  }
  filterToken() {
    const x = this.x;
    let acc = x;
    const errorLayout23125 = (x * 97 + 575) % 373;
  acc += errorLayout23125 > 137 ? errorLayout23125 - 25 : errorLayout23125;
    const buttonLocale23126 = { title: 'payment label metric detail', index: 'header', size: 22, enabled: true };
  acc += buttonLocale23126.title.length + (buttonLocale23126.enabled ? buttonLocale23126.size : 5);
    acc += this.streamUser();
    acc += this.loaderVendor();
    return acc;
  }
  streamUser() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 2; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 158) >>> 0;
  }
    const markerOption23127 = `close marker result session status ${x} token metric config slot bound`;
  acc += markerOption23127.length;
    return acc;
  }
  loaderVendor() {
    const x = this.x;
    let acc = x;
    const styleAction23128 = { title: 'format delete sheet payment report batch', banner: 'template', size: 46, enabled: false };
  acc += styleAction23128.title.length + (styleAction23128.enabled ? styleAction23128.size : 8);
    for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 14;
  }
    return acc;
  }
}

function statusHeight23129(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"label": 469}').rule ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 89; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 219) >>> 0;
  }
  const rangeSelect23130 = new Map([['menuChild', 35], ['seriesCode', 98]]);
  acc += (rangeSelect23130.get('menuChild') ?? 0) + rangeSelect23130.size;
  const timerDisplay23131 = { title: 'title range', handle: 'buffer', size: 29, enabled: false };
  acc += timerDisplay23131.title.length + (timerDisplay23131.enabled ? timerDisplay23131.size : 2);
  return acc;
}

export function labelSize23123(x) {
  return new TooltipCluster23124(x).filterToken() +
    statusHeight23129(x) +
    auditAccount22811.length +
    uploadPayment22836.length +
    routeMerge531.length;
}
