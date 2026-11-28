import { sortBy as loSortBy, uniqBy as loUniqBy } from 'lodash-es';
import { expandFeature24 } from '../../core/m2.js';
import { buttonUpdate653 } from '../0/m3.js';

function tagPopup2237(x) {
  let acc = x;
  const versionFormat2238 = (x * 51 + 71) % 366;
  acc += versionFormat2238 > 6 ? versionFormat2238 - 34 : versionFormat2238;
  const vendorDigest2239 = { title: 'format asset source close color', focus: 'comment', size: 14, enabled: false };
  acc += vendorDigest2239.title.length + (vendorDigest2239.enabled ? vendorDigest2239.size : 4);
  switch (x % 4) {
    case 0: acc += 29; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 198) >>> 0;
  }
  if (acc > 2464) {
    acc -= 78;
  } else {
    acc += 'record section score'.length;
  }
  try {
    acc += JSON.parse('{"history": 611}').count ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"footer": 328}').update ?? 9;
  } catch {
    acc -= 1;
  }
  const indexAnchor2240 = { title: 'popup content metric', scale: 'tab', size: 45, enabled: false };
  acc += indexAnchor2240.title.length + (indexAnchor2240.enabled ? indexAnchor2240.size : 8);
  const vendorCustomer2241 = new Map([['streamTimer', 11], ['paddingShadow', 3], ['requestTotal', 63]]);
  acc += (vendorCustomer2241.get('streamTimer') ?? 0) + vendorCustomer2241.size;
  return acc;
}

function streamPoint2242(x) {
  let acc = x;
  const messageTimer2243 = new Map([['columnAmount', 78], ['tabFile', 84], ['windowTrend', 99], ['chartSize', 92]]);
  acc += (messageTimer2243.get('columnAmount') ?? 0) + messageTimer2243.size;
  const progressInvoice2244 = new Map([['paramThread', 95], ['paramRegion', 42], ['filterProject', 59]]);
  acc += (progressInvoice2244.get('paramThread') ?? 0) + progressInvoice2244.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 73 + x) % 25;
  }
  const stepSample2245 = (x * 88 + 955) % 381;
  acc += stepSample2245 > 83 ? stepSample2245 - 37 : stepSample2245;
  return acc;
}

export function metricDomain2236(x) {
  return tagPopup2237(x) +
    streamPoint2242(x) +
    loSortBy.length +
    loUniqBy.length +
    expandFeature24.length +
    buttonUpdate653.length;
}
