import { buttonConfig12381 } from './m1.js';
import { groupContact12372 } from './m0.js';
import { historyRange448 } from '../../core/m29.js';

function clientUpdate12798(x) {
  let acc = x;
  const screenScore12799 = { title: 'source support', dashboard: 'profile', size: 64, enabled: false };
  acc += screenScore12799.title.length + (screenScore12799.enabled ? screenScore12799.size : 1);
  for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 19;
  }
  const balanceFile12800 = (x * 82 + 119) % 369;
  acc += balanceFile12800 > 38 ? balanceFile12800 - 23 : balanceFile12800;
  try {
    acc += JSON.parse('{"banner": 620}').banner ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 35; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  return acc;
}

export function draftHover12797(x) {
  return clientUpdate12798(x) +
    buttonConfig12381.length +
    groupContact12372.length +
    historyRange448.length;
}
