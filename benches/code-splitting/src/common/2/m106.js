import { cursorToken87 } from '../../core/m5.js';
import { pathMedia1999 } from '../1/m97.js';

function styleParent2136(x) {
  let acc = x;
  const metricSize2137 = [273, 256, 4, 186, 422, 116, 497].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += metricSize2137.reduce((sum, n) => sum + n, 0) % 3010;
  const scopeDigest2138 = { title: 'tooltip date', shift: 'feature', size: 28, enabled: false };
  acc += scopeDigest2138.title.length + (scopeDigest2138.enabled ? scopeDigest2138.size : 6);
  const drawerCaption2139 = new Map([['frameView', 61], ['customerVendor', 3], ['countProject', 59]]);
  acc += (drawerCaption2139.get('frameView') ?? 0) + drawerCaption2139.size;
  if (acc > 2464) {
    acc -= 428;
  } else {
    acc += 'total sheet update'.length;
  }
  switch (x % 3) {
    case 0: acc += 2; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 17) >>> 0;
  }
  return acc;
}

function cartBuffer2140(x) {
  let acc = x;
  const historyCode2141 = `edge ${x} shadow session expand`;
  acc += historyCode2141.length;
  const selectTicket2142 = { title: 'format badge', frame: 'button', size: 19, enabled: false };
  acc += selectTicket2142.title.length + (selectTicket2142.enabled ? selectTicket2142.size : 6);
  for (let i = 0; i < 3; i++) {
    acc += (i * 73 + x) % 17;
  }
  return acc;
}

export function bannerDocument2135(x) {
  return styleParent2136(x) +
    cartBuffer2140(x) +
    cursorToken87.length +
    pathMedia1999.length;
}
