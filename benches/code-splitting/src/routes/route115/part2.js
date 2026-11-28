import { clientRole22414 } from './part3.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { pickerColor21299 } from '../../features/area9/m3.js';
import { itemScope21397 } from '../../features/area9/m10.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { expandFeature24 } from '../../core/m2.js';

function primaryTask22422(x) {
  let acc = x;
  const titleBlock22423 = `rate icon sheet ${x} value version`;
  acc += titleBlock22423.length;
  const storeBalance22424 = new Map([['mediaChannel', 51], ['menuPoint', 42], ['progressScore', 94]]);
  acc += (storeBalance22424.get('mediaChannel') ?? 0) + storeBalance22424.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 70 + x) % 31;
  }
  return acc;
}

function periodShift22425(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 34; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 71) >>> 0;
  }
  try {
    acc += JSON.parse('{"label": 987}').document ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 72; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 46; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 70) >>> 0;
  }
  const rowVisible22426 = new Map([['paramDrawer', 71], ['exportPixel', 95]]);
  acc += (rowVisible22426.get('paramDrawer') ?? 0) + rowVisible22426.size;
  return acc;
}

export function dialogQueue22421(x) {
  return primaryTask22422(x) +
    periodShift22425(x) +
    clientRole22414.length +
    domainBadge21248.length +
    pickerColor21299.length +
    itemScope21397.length +
    cartCategory631.length +
    expandFeature24.length;
}
