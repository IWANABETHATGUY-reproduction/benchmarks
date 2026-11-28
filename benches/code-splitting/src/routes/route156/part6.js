import { rangePolicy28427 } from '../../features/area13/m9.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { auditImage28703 } from '../../features/area13/m25.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { cartCategory631 } from '../../common/0/m0.js';

function threadMedia28861(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"version": 850}').status ?? 5;
  } catch {
    acc -= 1;
  }
  const modalPopup28862 = (x * 90 + 685) % 82;
  acc += modalPopup28862 > 90 ? modalPopup28862 - 21 : modalPopup28862;
  for (let i = 0; i < 3; i++) {
    acc += (i * 47 + x) % 17;
  }
  return acc;
}

export function limitList28860(x) {
  return threadMedia28861(x) +
    rangePolicy28427.length +
    pointQuery28298.length +
    auditImage28703.length +
    badgeContact28307.length +
    cartCategory631.length;
}
