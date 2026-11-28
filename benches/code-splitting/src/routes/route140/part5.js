import { fieldNumber26038 } from './part6.js';
import { localeEvent24683 } from '../../features/area11/m5.js';
import { closeChart24716 } from '../../features/area11/m8.js';
import { popupButton25156 } from '../../features/area11/m34.js';
import { headerIcon993 } from '../../common/0/m28.js';

function updateBranch26044(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 69; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  if (acc > 4702) {
    acc -= 448;
  } else {
    acc += 'list'.length;
  }
  const countCard26045 = (x * 40 + 746) % 175;
  acc += countCard26045 > 126 ? countCard26045 - 41 : countCard26045;
  return acc;
}

class ListRegion26046 {
  constructor(x) {
    this.x = x;
  }
  clusterSupport() {
    const x = this.x;
    let acc = x;
    const menuItem26047 = [300, 329, 340, 464, 424, 487, 462].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += menuItem26047.reduce((sum, n) => sum + n, 0) % 8185;
    for (let i = 0; i < 3; i++) {
    acc += (i * 35 + x) % 9;
  }
    const modelDevice26048 = [277, 57, 228, 272, 150, 260, 286, 463].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += modelDevice26048.reduce((sum, n) => sum + n, 0) % 5162;
    const sheetEvent26049 = (x * 9 + 115) % 22;
  acc += sheetEvent26049 > 62 ? sheetEvent26049 - 9 : sheetEvent26049;
    switch (x % 3) {
    case 0: acc += 69; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 172) >>> 0;
  }
    const columnCustomer26050 = (x * 35 + 127) % 11;
  acc += columnCustomer26050 > 162 ? columnCustomer26050 - 32 : columnCustomer26050;
    return acc;
  }
}

export function menuBlock26043(x) {
  return updateBranch26044(x) +
    new ListRegion26046(x).clusterSupport() +
    fieldNumber26038.length +
    localeEvent24683.length +
    closeChart24716.length +
    popupButton25156.length +
    headerIcon993.length;
}
