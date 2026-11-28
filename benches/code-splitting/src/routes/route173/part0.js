import { countVisible31043 } from './part1.js';
import { dialogOffset30266 } from '../../features/area14/m29.js';
import { exportBatch30547 } from '../../features/area14/m39.js';
import { filterChart29888 } from '../../features/area14/m1.js';
import { cartCategory631 } from '../../common/0/m0.js';

function versionPadding31058(x) {
  let acc = x;
  const resultCache31059 = (x * 3 + 38) % 301;
  acc += resultCache31059 > 31 ? resultCache31059 - 12 : resultCache31059;
  if (acc > 1409) {
    acc -= 687;
  } else {
    acc += 'client member'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 32 + x) % 9;
  }
  return acc;
}

function storeDelta31060(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 15;
  }
  const chartDelete31061 = { title: 'order client', action: 'value', size: 35, enabled: true };
  acc += chartDelete31061.title.length + (chartDelete31061.enabled ? chartDelete31061.size : 5);
  const streamPanel31062 = [32, 356, 289, 26, 459].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += streamPanel31062.reduce((sum, n) => sum + n, 0) % 7835;
  const cursorConfig31063 = (x * 26 + 335) % 308;
  acc += cursorConfig31063 > 8 ? cursorConfig31063 - 9 : cursorConfig31063;
  const markerUpload31064 = (x * 74 + 138) % 248;
  acc += markerUpload31064 > 114 ? markerUpload31064 - 42 : markerUpload31064;
  for (let i = 0; i < 4; i++) {
    acc += (i * 60 + x) % 19;
  }
  return acc;
}

function searchToken31065(x) {
  let acc = x;
  const focusDelete31066 = (x * 14 + 929) % 233;
  acc += focusDelete31066 > 9 ? focusDelete31066 - 50 : focusDelete31066;
  const vendorSession31067 = [214, 160, 423, 444, 176].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += vendorSession31067.reduce((sum, n) => sum + n, 0) % 3521;
  if (acc > 423) {
    acc -= 874;
  } else {
    acc += 'title'.length;
  }
  const boundAnchor31068 = { title: 'zone margin tag icon slot pending', track: 'chart', size: 52, enabled: false };
  acc += boundAnchor31068.title.length + (boundAnchor31068.enabled ? boundAnchor31068.size : 9);
  return acc;
}

export function noticeImage31057(x) {
  return versionPadding31058(x) +
    storeDelta31060(x) +
    searchToken31065(x) +
    countVisible31043.length +
    dialogOffset30266.length +
    exportBatch30547.length +
    filterChart29888.length +
    cartCategory631.length;
}
