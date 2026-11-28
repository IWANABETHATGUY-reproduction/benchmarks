import { fieldRate2936 } from './m1.js';

function auditRoute3203(x) {
  let acc = x;
  const deltaCode3204 = (x * 58 + 290) % 25;
  acc += deltaCode3204 > 64 ? deltaCode3204 - 25 : deltaCode3204;
  const borderFormat3205 = { title: 'panel address token', series: 'price', size: 42, enabled: false };
  acc += borderFormat3205.title.length + (borderFormat3205.enabled ? borderFormat3205.size : 2);
  const groupConfig3206 = new Map([['localeTitle', 46], ['sessionFormat', 84], ['updateRate', 5]]);
  acc += (groupConfig3206.get('localeTitle') ?? 0) + groupConfig3206.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 12;
  }
  const panelProfile3207 = `token caption cart action vendor ${x} point screen number height`;
  acc += panelProfile3207.length;
  switch (x % 4) {
    case 0: acc += 72; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 217) >>> 0;
  }
  const tabBlock3208 = (x * 58 + 293) % 342;
  acc += tabBlock3208 > 199 ? tabBlock3208 - 19 : tabBlock3208;
  for (let i = 0; i < 2; i++) {
    acc += (i * 25 + x) % 24;
  }
  const pathPayment3209 = new Map([['closePopup', 71], ['tagRule', 50], ['shareConfirm', 36], ['spanScale', 72], ['seriesCount', 7]]);
  acc += (pathPayment3209.get('closePopup') ?? 0) + pathPayment3209.size;
  return acc;
}

function collapseQueue3210(x) {
  let acc = x;
  const contextValue3211 = new Map([['taskFormat', 16], ['fileError', 15], ['billingPath', 82], ['frameHistory', 20]]);
  acc += (contextValue3211.get('taskFormat') ?? 0) + contextValue3211.size;
  const focusLookup3212 = (x * 50 + 910) % 472;
  acc += focusLookup3212 > 111 ? focusLookup3212 - 16 : focusLookup3212;
  const issueZone3213 = [415, 249, 202, 98, 190].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += issueZone3213.reduce((sum, n) => sum + n, 0) % 6623;
  try {
    acc += JSON.parse('{"dashboard": 713}').task ?? 7;
  } catch {
    acc -= 1;
  }
  const trendDashboard3214 = (x * 75 + 751) % 175;
  acc += trendDashboard3214 > 78 ? trendDashboard3214 - 44 : trendDashboard3214;
  for (let i = 0; i < 3; i++) {
    acc += (i * 18 + x) % 10;
  }
  switch (x % 3) {
    case 0: acc += 56; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 112) >>> 0;
  }
  const cacheSlot3215 = (x * 58 + 40) % 454;
  acc += cacheSlot3215 > 31 ? cacheSlot3215 - 12 : cacheSlot3215;
  try {
    acc += JSON.parse('{"width": 840}').padding ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function collapseContact3202(x) {
  return auditRoute3203(x) +
    collapseQueue3210(x) +
    fieldRate2936.length;
}
