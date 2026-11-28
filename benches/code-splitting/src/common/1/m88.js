import { routePosition332 } from '../../core/m20.js';
import { visibleStatus1036 } from '../0/m30.js';

function tabClient1861(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"rate": 555}').upload ?? 2;
  } catch {
    acc -= 1;
  }
  const modeEntry1862 = (x * 57 + 454) % 312;
  acc += modeEntry1862 > 11 ? modeEntry1862 - 31 : modeEntry1862;
  const iconFolder1863 = new Map([['invoiceHeight', 71], ['modalHandle', 56]]);
  acc += (iconFolder1863.get('invoiceHeight') ?? 0) + iconFolder1863.size;
  const eventClient1864 = { title: 'field device', category: 'customer', size: 47, enabled: false };
  acc += eventClient1864.title.length + (eventClient1864.enabled ? eventClient1864.size : 8);
  switch (x % 3) {
    case 0: acc += 95; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  return acc;
}

function expandModel1865(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"folder": 242}').document ?? 7;
  } catch {
    acc -= 1;
  }
  const sizeClient1866 = new Map([['groupOption', 26], ['planDashboard', 59], ['itemTrack', 21], ['chartSample', 38]]);
  acc += (sizeClient1866.get('groupOption') ?? 0) + sizeClient1866.size;
  const menuPath1867 = (x * 91 + 846) % 225;
  acc += menuPath1867 > 87 ? menuPath1867 - 39 : menuPath1867;
  switch (x % 4) {
    case 0: acc += 60; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 198) >>> 0;
  }
  if (acc > 836) {
    acc -= 560;
  } else {
    acc += 'hidden'.length;
  }
  return acc;
}

export function imageBound1860(x) {
  return tabClient1861(x) +
    expandModel1865(x) +
    routePosition332.length +
    visibleStatus1036.length;
}
