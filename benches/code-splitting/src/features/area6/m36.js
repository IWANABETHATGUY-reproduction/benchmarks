import { noticeStatus15708 } from './m0.js';
import { displayPanel15742 } from './m3.js';
import { sizeCell8 } from '../../core/m1.js';

function templateCustomer16211(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 150) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 77 + x) % 23;
  }
  if (acc > 1372) {
    acc -= 592;
  } else {
    acc += 'link'.length;
  }
  const totalTimer16212 = new Map([['labelCustomer', 11], ['commentScope', 17], ['timerFlag', 77], ['entryColumn', 0]]);
  acc += (totalTimer16212.get('labelCustomer') ?? 0) + totalTimer16212.size;
  const cityRate16213 = `modal source ${x} scale content`;
  acc += cityRate16213.length;
  return acc;
}

export function sessionMarker16210(x) {
  return templateCustomer16211(x) +
    noticeStatus15708.length +
    displayPanel15742.length +
    sizeCell8.length;
}
