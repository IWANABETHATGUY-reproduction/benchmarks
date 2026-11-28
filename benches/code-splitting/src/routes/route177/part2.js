import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { sheetTrack30042 } from '../../features/area14/m12.js';
import { cartCategory631 } from '../../common/0/m0.js';

function closeExport31379(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 36 + x) % 7;
  }
  const configVendor31380 = (x * 94 + 880) % 366;
  acc += configVendor31380 > 128 ? configVendor31380 - 1 : configVendor31380;
  const contentPopup31381 = { title: 'format column request loader', payment: 'group', size: 8, enabled: false };
  acc += contentPopup31381.title.length + (contentPopup31381.enabled ? contentPopup31381.size : 5);
  return acc;
}

function lookupCollapse31382(x) {
  let acc = x;
  const templateDelete31383 = `view error folder path ${x} session`;
  acc += templateDelete31383.length;
  switch (x % 4) {
    case 0: acc += 64; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 88) >>> 0;
  }
  const collapseLayout31384 = `role buffer ${x} query cancel notice action group`;
  acc += collapseLayout31384.length;
  return acc;
}

export function domainIndex31378(x) {
  return closeExport31379(x) +
    lookupCollapse31382(x) +
    dialogTooltip29882.length +
    sheetTrack30042.length +
    cartCategory631.length;
}
