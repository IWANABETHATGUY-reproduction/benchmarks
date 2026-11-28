import { contactFilter26655 } from './m11.js';
import { sizeCell8 } from '../../core/m1.js';

function priceConfig26887(x) {
  let acc = x;
  if (acc > 1834) {
    acc -= 870;
  } else {
    acc += 'dialog'.length;
  }
  const exportMonth26888 = [45, 234, 276, 114, 138].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += exportMonth26888.reduce((sum, n) => sum + n, 0) % 9764;
  try {
    acc += JSON.parse('{"shift": 555}').context ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 75 + x) % 11;
  }
  if (acc > 2539) {
    acc -= 135;
  } else {
    acc += 'price button'.length;
  }
  return acc;
}

export function addressSlot26886(x) {
  return priceConfig26887(x) +
    contactFilter26655.length +
    sizeCell8.length;
}
