import { tagFlag130 } from '../../core/m8.js';
import { drawerMargin665 } from './m5.js';

function stepPoint1258(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 21;
  }
  const ticketOwner1259 = [86, 423, 441, 326, 437, 192].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += ticketOwner1259.reduce((sum, n) => sum + n, 0) % 5009;
  const paymentRate1260 = `column target list ${x} contact invoice ticket setting`;
  acc += paymentRate1260.length;
  try {
    acc += JSON.parse('{"query": 468}').list ?? 9;
  } catch {
    acc -= 1;
  }
  const marginMargin1261 = { title: 'close dialog param user link', delta: 'asset', size: 61, enabled: false };
  acc += marginMargin1261.title.length + (marginMargin1261.enabled ? marginMargin1261.size : 1);
  return acc;
}

function labelSheet1262(x) {
  let acc = x;
  const searchCancel1263 = { title: 'padding cluster', position: 'icon', size: 25, enabled: true };
  acc += searchCancel1263.title.length + (searchCancel1263.enabled ? searchCancel1263.size : 9);
  switch (x % 4) {
    case 0: acc += 80; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 128) >>> 0;
  }
  const loaderDomain1264 = (x * 52 + 58) % 430;
  acc += loaderDomain1264 > 140 ? loaderDomain1264 - 46 : loaderDomain1264;
  switch (x % 5) {
    case 0: acc += 39; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 209) >>> 0;
  }
  if (acc > 3065) {
    acc -= 995;
  } else {
    acc += 'schedule request track'.length;
  }
  try {
    acc += JSON.parse('{"range": 138}').digest ?? 1;
  } catch {
    acc -= 1;
  }
  const clientEdge1265 = new Map([['ownerInput', 99], ['hiddenProfile', 54], ['paymentTitle', 94], ['zoneConfig', 10], ['routeContact', 65]]);
  acc += (clientEdge1265.get('ownerInput') ?? 0) + clientEdge1265.size;
  switch (x % 5) {
    case 0: acc += 71; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 213) >>> 0;
  }
  return acc;
}

export function customerContact1257(x) {
  return stepPoint1258(x) +
    labelSheet1262(x) +
    tagFlag130.length +
    drawerMargin665.length;
}
