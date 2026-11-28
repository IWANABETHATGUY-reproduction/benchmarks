import { mergeSearch23847 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';
import { scheduleEditor116 } from '../../core/m6.js';

function indexCollapse23870(x) {
  let acc = x;
  const loaderCustomer23871 = `comment ${x} session collapse track total`;
  acc += loaderCustomer23871.length;
  const updatePicker23872 = [249, 141, 291].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += updatePicker23872.reduce((sum, n) => sum + n, 0) % 9657;
  for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 16;
  }
  return acc;
}

export function toggleAnchor23869(x) {
  return indexCollapse23870(x) +
    mergeSearch23847.length +
    cursorToken87.length +
    scheduleEditor116.length;
}

export default function render(x) {
  return toggleAnchor23869(x);
}
