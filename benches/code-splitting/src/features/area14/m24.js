import { anchorZone29912 } from './m2.js';
import { optionEdge69 } from '../../core/m4.js';

function pointDetail30201(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 22; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 233) >>> 0;
  }
  try {
    acc += JSON.parse('{"scale": 3}').label ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"screen": 390}').panel ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 71 + x) % 20;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 59 + x) % 11;
  }
  switch (x % 5) {
    case 0: acc += 34; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 204) >>> 0;
  }
  const drawerHover30202 = new Map([['scaleSpan', 84], ['widthUpload', 72], ['selectPayment', 99]]);
  acc += (drawerHover30202.get('scaleSpan') ?? 0) + drawerHover30202.size;
  const streamList30203 = { title: 'role message plan trend window', picker: 'step', size: 28, enabled: false };
  acc += streamList30203.title.length + (streamList30203.enabled ? streamList30203.size : 6);
  try {
    acc += JSON.parse('{"feature": 718}').label ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function pageModel30204(x) {
  let acc = x;
  if (acc > 164) {
    acc -= 243;
  } else {
    acc += 'sort'.length;
  }
  return acc;
}

export function settingOption30200(x) {
  return pointDetail30201(x) +
    pageModel30204(x) +
    anchorZone29912.length +
    optionEdge69.length;
}
