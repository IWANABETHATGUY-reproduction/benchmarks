import { cursorToken87 } from '../../core/m5.js';

function viewMonth2544(x) {
  let acc = x;
  const policyFormat2545 = (x * 87 + 857) % 311;
  acc += policyFormat2545 > 89 ? policyFormat2545 - 30 : policyFormat2545;
  for (let i = 0; i < 3; i++) {
    acc += (i * 21 + x) % 29;
  }
  const modalDelete2546 = (x * 5 + 543) % 113;
  acc += modalDelete2546 > 6 ? modalDelete2546 - 9 : modalDelete2546;
  const cityField2547 = (x * 47 + 265) % 217;
  acc += cityField2547 > 18 ? cityField2547 - 28 : cityField2547;
  const historySupport2548 = [405, 259, 253, 340, 377, 356].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += historySupport2548.reduce((sum, n) => sum + n, 0) % 1604;
  for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 17;
  }
  const sectionShift2549 = [129, 86, 130].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += sectionShift2549.reduce((sum, n) => sum + n, 0) % 3331;
  const invoiceConfirm2550 = new Map([['cursorSource', 75], ['widthPath', 54], ['rangeSize', 97], ['primaryFolder', 75]]);
  acc += (invoiceConfirm2550.get('cursorSource') ?? 0) + invoiceConfirm2550.size;
  try {
    acc += JSON.parse('{"item": 196}').child ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function columnDelete2551(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 91; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 206) >>> 0;
  }
  const positionBorder2552 = [246, 147, 105, 329].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += positionBorder2552.reduce((sum, n) => sum + n, 0) % 1660;
  switch (x % 5) {
    case 0: acc += 89; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 37) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 66 + x) % 30;
  }
  return acc;
}

function clientSeries2553(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"audit": 772}').category ?? 7;
  } catch {
    acc -= 1;
  }
  const requestSheet2554 = (x * 15 + 102) % 466;
  acc += requestSheet2554 > 99 ? requestSheet2554 - 41 : requestSheet2554;
  const limitVersion2555 = `flag style project ${x} sheet notice document field amount`;
  acc += limitVersion2555.length;
  const rateNumber2556 = [296, 450, 458, 53, 234, 120].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += rateNumber2556.reduce((sum, n) => sum + n, 0) % 5401;
  return acc;
}

export function groupRange2543(x) {
  return viewMonth2544(x) +
    columnDelete2551(x) +
    clientSeries2553(x) +
    cursorToken87.length;
}
