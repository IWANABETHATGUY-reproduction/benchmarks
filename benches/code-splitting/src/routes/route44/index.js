import { optionView12001 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { confirmSlot53 } from '../../core/m3.js';

function orderValue12007(x) {
  let acc = x;
  const profileDetail12008 = [85, 189, 236, 292].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += profileDetail12008.reduce((sum, n) => sum + n, 0) % 9383;
  const queueBorder12009 = { title: 'value loader block', marker: 'customer', size: 31, enabled: false };
  acc += queueBorder12009.title.length + (queueBorder12009.enabled ? queueBorder12009.size : 4);
  return acc;
}

export function modelBanner12006(x) {
  return orderValue12007(x) +
    optionView12001.length +
    sizeCell8.length +
    confirmSlot53.length;
}

export default function render(x) {
  return modelBanner12006(x);
}
