import { listEvent14606 } from './part2.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { ownerError14373 } from '../../features/area5/m27.js';

function cacheBorder14614(x) {
  let acc = x;
  if (acc > 312) {
    acc -= 487;
  } else {
    acc += 'report batch title'.length;
  }
  const modelPage14615 = (x * 89 + 422) % 441;
  acc += modelPage14615 > 195 ? modelPage14615 - 40 : modelPage14615;
  for (let i = 0; i < 4; i++) {
    acc += (i * 15 + x) % 31;
  }
  return acc;
}

function accountInvoice14616(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 73 + x) % 30;
  }
  try {
    acc += JSON.parse('{"point": 102}').flag ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function confirmCell14613(x) {
  return cacheBorder14614(x) +
    accountInvoice14616(x) +
    listEvent14606.length +
    domainFilter14037.length +
    sizeTeam14006.length +
    ownerError14373.length;
}
