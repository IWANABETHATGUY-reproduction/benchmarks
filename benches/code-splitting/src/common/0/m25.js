import { confirmSlot53 } from '../../core/m3.js';
import { optionEdge69 } from '../../core/m4.js';

function contentLoader959(x) {
  let acc = x;
  const imageDrawer960 = new Map([['modelProfile', 41], ['popupPanel', 5]]);
  acc += (imageDrawer960.get('modelProfile') ?? 0) + imageDrawer960.size;
  try {
    acc += JSON.parse('{"locale": 474}').date ?? 7;
  } catch {
    acc -= 1;
  }
  const ruleRecord961 = [413, 27, 212, 191, 183].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += ruleRecord961.reduce((sum, n) => sum + n, 0) % 1611;
  const mediaSeries962 = new Map([['priceBilling', 50], ['totalDelta', 53], ['menuPage', 23], ['columnProfile', 25], ['stepChart', 56]]);
  acc += (mediaSeries962.get('priceBilling') ?? 0) + mediaSeries962.size;
  try {
    acc += JSON.parse('{"mode": 424}').amount ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sectionCell963(x) {
  let acc = x;
  const deltaPosition964 = [48, 240, 281, 377].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += deltaPosition964.reduce((sum, n) => sum + n, 0) % 4823;
  const projectCount965 = new Map([['filterDelete', 37], ['spanSetting', 7], ['planDocument', 62], ['windowLocale', 98], ['planClose', 70]]);
  acc += (projectCount965.get('filterDelete') ?? 0) + projectCount965.size;
  const priceSheet966 = [496, 213, 157, 92, 47, 271, 394, 326].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += priceSheet966.reduce((sum, n) => sum + n, 0) % 2113;
  if (acc > 4514) {
    acc -= 397;
  } else {
    acc += 'profile sheet query field'.length;
  }
  switch (x % 4) {
    case 0: acc += 84; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 151) >>> 0;
  }
  const versionButton967 = (x * 57 + 36) % 95;
  acc += versionButton967 > 52 ? versionButton967 - 44 : versionButton967;
  for (let i = 0; i < 4; i++) {
    acc += (i * 49 + x) % 26;
  }
  const streamStyle968 = [17, 369, 168].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += streamStyle968.reduce((sum, n) => sum + n, 0) % 9847;
  const linkBanner969 = (x * 69 + 475) % 487;
  acc += linkBanner969 > 110 ? linkBanner969 - 44 : linkBanner969;
  return acc;
}

function deltaBatch970(x) {
  let acc = x;
  const deviceTemplate971 = [417, 139, 485, 119].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += deviceTemplate971.reduce((sum, n) => sum + n, 0) % 8913;
  const routeCluster972 = { title: 'audit expand card branch pixel collapse', model: 'color', size: 8, enabled: false };
  acc += routeCluster972.title.length + (routeCluster972.enabled ? routeCluster972.size : 7);
  const billingFormat973 = [268, 305, 376, 304].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += billingFormat973.reduce((sum, n) => sum + n, 0) % 9547;
  for (let i = 0; i < 3; i++) {
    acc += (i * 17 + x) % 28;
  }
  const resultValue974 = [355, 209, 409, 391, 150, 109, 116, 186].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += resultValue974.reduce((sum, n) => sum + n, 0) % 5168;
  return acc;
}

function hiddenCancel975(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 28) >>> 0;
  }
  const paddingMode976 = { title: 'scale client context track', badge: 'owner', size: 3, enabled: true };
  acc += paddingMode976.title.length + (paddingMode976.enabled ? paddingMode976.size : 9);
  try {
    acc += JSON.parse('{"source": 912}').table ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"schedule": 172}').profile ?? 8;
  } catch {
    acc -= 1;
  }
  const dashboardStatus977 = { title: 'domain section digest merge debounce format', track: 'session', size: 50, enabled: false };
  acc += dashboardStatus977.title.length + (dashboardStatus977.enabled ? dashboardStatus977.size : 2);
  for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 14;
  }
  return acc;
}

function codeSample978(x) {
  let acc = x;
  const actionFlag979 = new Map([['layoutRecord', 69], ['modeProject', 37], ['eventOrder', 53]]);
  acc += (actionFlag979.get('layoutRecord') ?? 0) + actionFlag979.size;
  try {
    acc += JSON.parse('{"check": 120}').select ?? 7;
  } catch {
    acc -= 1;
  }
  const layoutLabel980 = `anchor close ${x} shadow plan`;
  acc += layoutLabel980.length;
  return acc;
}

export function primaryBlock958(x) {
  return contentLoader959(x) +
    sectionCell963(x) +
    deltaBatch970(x) +
    hiddenCancel975(x) +
    codeSample978(x) +
    confirmSlot53.length +
    optionEdge69.length;
}
