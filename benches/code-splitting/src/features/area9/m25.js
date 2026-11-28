import { categoryHeight21263 } from './m1.js';
import { historyRange448 } from '../../core/m29.js';

function cursorTitle21609(x) {
  let acc = x;
  const shadowStatus21610 = `history profile visible ${x} upload`;
  acc += shadowStatus21610.length;
  const groupToken21611 = `route tooltip header select check ${x} action series`;
  acc += groupToken21611.length;
  const sectionPolicy21612 = `payment stream cluster address link ${x} result marker cache zone billing`;
  acc += sectionPolicy21612.length;
  if (acc > 1297) {
    acc -= 789;
  } else {
    acc += 'status month display limit'.length;
  }
  switch (x % 4) {
    case 0: acc += 21; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 177) >>> 0;
  }
  const dialogTag21613 = (x * 79 + 87) % 68;
  acc += dialogTag21613 > 67 ? dialogTag21613 - 48 : dialogTag21613;
  for (let i = 0; i < 2; i++) {
    acc += (i * 18 + x) % 23;
  }
  return acc;
}

export function settingSample21608(x) {
  return cursorTitle21609(x) +
    categoryHeight21263.length +
    historyRange448.length;
}
