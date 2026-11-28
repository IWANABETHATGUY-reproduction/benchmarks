import { messageLoader22341 } from './part3.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';
import { pickerColor21299 } from '../../features/area9/m3.js';
import { paramStep21355 } from '../../features/area9/m8.js';
import { statusLabel21277 } from '../../features/area9/m2.js';
import { threadView2499 } from '../../common/2/m126.js';

function progressPicker22351(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 42 + x) % 18;
  }
  switch (x % 4) {
    case 0: acc += 79; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 3) >>> 0;
  }
  if (acc > 4822) {
    acc -= 283;
  } else {
    acc += 'email chart timer step'.length;
  }
  switch (x % 4) {
    case 0: acc += 49; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 163) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 28 + x) % 28;
  }
  const exportFormat22352 = new Map([['templateAmount', 74], ['queueRule', 2], ['tagPadding', 59], ['widthMode', 78], ['clientMargin', 12]]);
  acc += (exportFormat22352.get('templateAmount') ?? 0) + exportFormat22352.size;
  return acc;
}

export function calendarPadding22350(x) {
  return progressPicker22351(x) +
    messageLoader22341.length +
    categoryHeight21263.length +
    pickerColor21299.length +
    paramStep21355.length +
    statusLabel21277.length +
    threadView2499.length;
}
