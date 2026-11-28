import { trendValue21205 } from './part0.js';
import { modelTooltip489 } from '../../core/m31.js';
import { priceIndex304 } from '../../core/m18.js';

function hiddenReview21234(x) {
  let acc = x;
  const listFormat21235 = new Map([['periodConfirm', 19], ['cityTheme', 99], ['sectionApply', 84]]);
  acc += (listFormat21235.get('periodConfirm') ?? 0) + listFormat21235.size;
  const pickerStep21236 = (x * 24 + 862) % 326;
  acc += pickerStep21236 > 71 ? pickerStep21236 - 1 : pickerStep21236;
  const colorCluster21237 = new Map([['quotaCluster', 54], ['hiddenScore', 71]]);
  acc += (colorCluster21237.get('quotaCluster') ?? 0) + colorCluster21237.size;
  return acc;
}

function handleRule21238(x) {
  let acc = x;
  const tableCluster21239 = new Map([['userHandle', 20], ['pendingRecord', 78], ['priceConfirm', 96]]);
  acc += (tableCluster21239.get('userHandle') ?? 0) + tableCluster21239.size;
  const contactLimit21240 = (x * 52 + 401) % 26;
  acc += contactLimit21240 > 18 ? contactLimit21240 - 12 : contactLimit21240;
  for (let i = 0; i < 2; i++) {
    acc += (i * 51 + x) % 31;
  }
  switch (x % 3) {
    case 0: acc += 31; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 217) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 22;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 16;
  }
  return acc;
}

function progressMonth21241(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 25 + x) % 20;
  }
  const confirmExport21242 = new Map([['dataScope', 22], ['labelOffset', 99]]);
  acc += (confirmExport21242.get('dataScope') ?? 0) + confirmExport21242.size;
  if (acc > 1214) {
    acc -= 482;
  } else {
    acc += 'bound support'.length;
  }
  const quotaFormat21243 = (x * 29 + 958) % 301;
  acc += quotaFormat21243 > 142 ? quotaFormat21243 - 18 : quotaFormat21243;
  if (acc > 1549) {
    acc -= 586;
  } else {
    acc += 'domain file'.length;
  }
  if (acc > 1029) {
    acc -= 358;
  } else {
    acc += 'image'.length;
  }
  return acc;
}

function borderScore21244(x) {
  let acc = x;
  const expandScore21245 = new Map([['searchTask', 1], ['applyPopup', 51], ['slotTarget', 4], ['titlePadding', 21]]);
  acc += (expandScore21245.get('searchTask') ?? 0) + expandScore21245.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 41 + x) % 20;
  }
  const spanItem21246 = (x * 49 + 116) % 459;
  acc += spanItem21246 > 28 ? spanItem21246 - 30 : spanItem21246;
  switch (x % 3) {
    case 0: acc += 7; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 155) >>> 0;
  }
  const filterContext21247 = { title: 'check stream style', color: 'padding', size: 17, enabled: true };
  acc += filterContext21247.title.length + (filterContext21247.enabled ? filterContext21247.size : 8);
  return acc;
}

export function toggleFilter21233(x) {
  return hiddenReview21234(x) +
    handleRule21238(x) +
    progressMonth21241(x) +
    borderScore21244(x) +
    trendValue21205.length +
    modelTooltip489.length +
    priceIndex304.length;
}

export const loadDetails = () => import('./details.js');

export default async function render(x) {
  const widget = await import('../../widgets/widget2/index.js');
  return toggleFilter21233(x) + widget.default(x);
}
