import { hiddenContact10458 } from './part3.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { positionLink8991 } from '../../features/area2/m6.js';
import { contactAmount9213 } from '../../features/area2/m12.js';
import { confirmSlot53 } from '../../core/m3.js';

function localeContext10473(x) {
  let acc = x;
  if (acc > 2342) {
    acc -= 403;
  } else {
    acc += 'menu'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 30;
  }
  try {
    acc += JSON.parse('{"panel": 504}').popup ?? 6;
  } catch {
    acc -= 1;
  }
  const progressDelta10474 = [287, 473, 223, 97].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += progressDelta10474.reduce((sum, n) => sum + n, 0) % 1466;
  const buttonSize10475 = [322, 497, 178, 252, 253, 71, 270, 60].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += buttonSize10475.reduce((sum, n) => sum + n, 0) % 9943;
  const previewSize10476 = { title: 'contact score', draft: 'workspace', size: 38, enabled: false };
  acc += previewSize10476.title.length + (previewSize10476.enabled ? previewSize10476.size : 3);
  const historyDebounce10477 = (x * 78 + 108) % 305;
  acc += historyDebounce10477 > 27 ? historyDebounce10477 - 43 : historyDebounce10477;
  return acc;
}

function emailHandle10478(x) {
  let acc = x;
  const handleClose10479 = [102, 283, 467, 43, 239, 287].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += handleClose10479.reduce((sum, n) => sum + n, 0) % 3455;
  return acc;
}

export function paymentPoint10472(x) {
  return localeContext10473(x) +
    emailHandle10478(x) +
    hiddenContact10458.length +
    displayBound8902.length +
    positionLink8991.length +
    contactAmount9213.length +
    confirmSlot53.length;
}
