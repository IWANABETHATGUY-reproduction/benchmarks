import { cursorToken87 } from '../../core/m5.js';
import { auditLimit0 } from '../../core/m0.js';

function supportEntry2655(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 9 + x) % 18;
  }
  const userRow2656 = { title: 'bound context badge pending address', account: 'sort', size: 12, enabled: true };
  acc += userRow2656.title.length + (userRow2656.enabled ? userRow2656.size : 8);
  for (let i = 0; i < 4; i++) {
    acc += (i * 27 + x) % 21;
  }
  return acc;
}

function headerMember2657(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"context": 793}').range ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function accountPrimary2654(x) {
  return supportEntry2655(x) +
    headerMember2657(x) +
    cursorToken87.length +
    auditLimit0.length;
}
