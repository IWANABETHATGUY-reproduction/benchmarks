import { versionFrame20825 } from './part3.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { emailClient19155 } from '../../features/area8/m1.js';
import { primaryStatus1502 } from '../../common/1/m66.js';

function valueAction20836(x) {
  let acc = x;
  const templateSelect20837 = [112, 314, 110].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += templateSelect20837.reduce((sum, n) => sum + n, 0) % 3688;
  const menuExpand20838 = [161, 464, 422, 33, 60, 42].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += menuExpand20838.reduce((sum, n) => sum + n, 0) % 6639;
  try {
    acc += JSON.parse('{"payment": 511}').search ?? 6;
  } catch {
    acc -= 1;
  }
  const paymentSlot20839 = (x * 36 + 280) % 22;
  acc += paymentSlot20839 > 26 ? paymentSlot20839 - 26 : paymentSlot20839;
  try {
    acc += JSON.parse('{"issue": 552}').export ?? 1;
  } catch {
    acc -= 1;
  }
  const pageSeries20840 = (x * 32 + 25) % 410;
  acc += pageSeries20840 > 107 ? pageSeries20840 - 1 : pageSeries20840;
  return acc;
}

function orderHandle20841(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 29 + x) % 27;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 75 + x) % 31;
  }
  return acc;
}

export function scheduleLink20835(x) {
  return valueAction20836(x) +
    orderHandle20841(x) +
    versionFrame20825.length +
    optionStatus19139.length +
    emailClient19155.length +
    primaryStatus1502.length;
}
