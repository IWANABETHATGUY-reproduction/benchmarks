import { orderCity20426 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function checkStream20544(x) {
  let acc = x;
  const marginPrice20545 = [191, 37, 392, 462, 130, 372].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += marginPrice20545.reduce((sum, n) => sum + n, 0) % 5051;
  const searchChart20546 = new Map([['pendingDigest', 73], ['groupHeader', 64], ['indexSheet', 18]]);
  acc += (searchChart20546.get('pendingDigest') ?? 0) + searchChart20546.size;
  const colorBlock20547 = `cursor screen setting email ${x} position parent position batch member`;
  acc += colorBlock20547.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 67 + x) % 24;
  }
  const displayScale20548 = `target image offset style address ${x} notice rule field`;
  acc += displayScale20548.length;
  const displayInvoice20549 = (x * 4 + 189) % 247;
  acc += displayInvoice20549 > 54 ? displayInvoice20549 - 47 : displayInvoice20549;
  const screenThread20550 = [263, 198, 46, 493, 348].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += screenThread20550.reduce((sum, n) => sum + n, 0) % 4710;
  switch (x % 3) {
    case 0: acc += 19; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 233) >>> 0;
  }
  return acc;
}

function rangeConfig20551(x) {
  let acc = x;
  const configCell20552 = [68, 207, 490, 225, 33].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += configCell20552.reduce((sum, n) => sum + n, 0) % 2366;
  switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  if (acc > 191) {
    acc -= 127;
  } else {
    acc += 'scale active'.length;
  }
  if (acc > 3737) {
    acc -= 885;
  } else {
    acc += 'commit city badge version'.length;
  }
  const childWidth20553 = (x * 14 + 70) % 228;
  acc += childWidth20553 > 112 ? childWidth20553 - 4 : childWidth20553;
  return acc;
}

export function heightSize20543(x) {
  return checkStream20544(x) +
    rangeConfig20551(x) +
    orderCity20426.length +
    auditLimit0.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return heightSize20543(x);
}
