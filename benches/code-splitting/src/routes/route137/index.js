import { cacheMonth25781 } from './part0.js';
import { storeDraft395 } from '../../core/m23.js';
import { confirmSlot53 } from '../../core/m3.js';

function anchorQueue25801(x) {
  let acc = x;
  const cacheRate25802 = { title: 'result target feature history', format: 'shift', size: 26, enabled: true };
  acc += cacheRate25802.title.length + (cacheRate25802.enabled ? cacheRate25802.size : 1);
  if (acc > 4129) {
    acc -= 718;
  } else {
    acc += 'toggle cancel'.length;
  }
  const emailFile25803 = `session summary feature timer ${x} city`;
  acc += emailFile25803.length;
  return acc;
}

export function pixelLookup25800(x) {
  return anchorQueue25801(x) +
    cacheMonth25781.length +
    storeDraft395.length +
    confirmSlot53.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return pixelLookup25800(x);
}
