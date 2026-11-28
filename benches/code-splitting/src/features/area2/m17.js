import { dateMerge9151 } from './m10.js';
import { expandFeature24 } from '../../core/m2.js';

function contactOption9315(x) {
  let acc = x;
  const hiddenThread9316 = { title: 'channel param model path border', close: 'index', size: 46, enabled: false };
  acc += hiddenThread9316.title.length + (hiddenThread9316.enabled ? hiddenThread9316.size : 2);
  const configFormat9317 = (x * 36 + 899) % 15;
  acc += configFormat9317 > 61 ? configFormat9317 - 41 : configFormat9317;
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 17;
  }
  switch (x % 4) {
    case 0: acc += 72; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 163) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 41; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 205) >>> 0;
  }
  const confirmLocale9318 = `date status calendar ${x} owner tooltip project`;
  acc += confirmLocale9318.length;
  const invoiceDelta9319 = (x * 23 + 598) % 484;
  acc += invoiceDelta9319 > 192 ? invoiceDelta9319 - 42 : invoiceDelta9319;
  try {
    acc += JSON.parse('{"option": 335}').billing ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 2938) {
    acc -= 411;
  } else {
    acc += 'owner commit shift'.length;
  }
  return acc;
}

function positionShare9320(x) {
  let acc = x;
  const closeDialog9321 = `locale channel ${x} balance channel asset popup color`;
  acc += closeDialog9321.length;
  const debounceColumn9322 = { title: 'digest notice', scope: 'size', size: 55, enabled: true };
  acc += debounceColumn9322.title.length + (debounceColumn9322.enabled ? debounceColumn9322.size : 7);
  if (acc > 1657) {
    acc -= 585;
  } else {
    acc += 'height draft'.length;
  }
  if (acc > 2681) {
    acc -= 726;
  } else {
    acc += 'device'.length;
  }
  try {
    acc += JSON.parse('{"display": 678}').field ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 2880) {
    acc -= 247;
  } else {
    acc += 'button'.length;
  }
  const deviceFolder9323 = (x * 42 + 863) % 94;
  acc += deviceFolder9323 > 174 ? deviceFolder9323 - 3 : deviceFolder9323;
  try {
    acc += JSON.parse('{"cart": 736}').style ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function sheetInvoice9314(x) {
  return contactOption9315(x) +
    positionShare9320(x) +
    dateMerge9151.length +
    expandFeature24.length;
}
