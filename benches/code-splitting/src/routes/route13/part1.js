import { paymentIcon7330 } from '../../features/area1/m0.js';
import { viewOrder7429 } from '../../features/area1/m8.js';

function documentModel8103(x) {
  let acc = x;
  const paymentExpand8104 = (x * 17 + 374) % 477;
  acc += paymentExpand8104 > 41 ? paymentExpand8104 - 16 : paymentExpand8104;
  for (let i = 0; i < 4; i++) {
    acc += (i * 3 + x) % 15;
  }
  const modelSize8105 = new Map([['sizeMonth', 43], ['viewDate', 15], ['pageChart', 54]]);
  acc += (modelSize8105.get('sizeMonth') ?? 0) + modelSize8105.size;
  return acc;
}

function badgeDialog8106(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 92; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 121) >>> 0;
  }
  const dateDocument8107 = [138, 76, 369].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += dateDocument8107.reduce((sum, n) => sum + n, 0) % 1956;
  switch (x % 3) {
    case 0: acc += 24; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 169) >>> 0;
  }
  const menuZone8108 = [162, 73, 176, 267, 239].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += menuZone8108.reduce((sum, n) => sum + n, 0) % 5497;
  return acc;
}

export function ownerQuery8102(x) {
  return documentModel8103(x) +
    badgeDialog8106(x) +
    paymentIcon7330.length +
    viewOrder7429.length;
}
